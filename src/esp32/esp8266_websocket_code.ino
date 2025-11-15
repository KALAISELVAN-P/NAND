#include <ESP8266WiFi.h>
#include <ESP8266WebServer.h>
#include <WebSocketsServer.h>
#include <ArduinoJson.h>

const char* ssid = "IOT";
const char* password = "123456789";

ESP8266WebServer server(80);
WebSocketsServer webSocket = WebSocketsServer(8080);

// SAFE GPIO PINS
#define PUMP_RELAY_PIN 14     // D5
#define POWER_SWITCH_PIN 12   // D6

float solarVoltage = 0.0;
float batteryVoltage = 0.0;

bool pumpStatus = false;
String powerSource = "Solar";
String operationMode = "Auto";

// Thresholds for 0–5V simulation
float solarHighThreshold = 4.0;
float solarLowThreshold  = 2.0;

unsigned long lastSensorRead = 0;
unsigned long lastDataSend = 0;

void setup() {
  Serial.begin(115200);
  randomSeed(analogRead(A0));   // Random voltage seed

  pinMode(PUMP_RELAY_PIN, OUTPUT);
  pinMode(POWER_SWITCH_PIN, OUTPUT);
  digitalWrite(PUMP_RELAY_PIN, LOW);
  digitalWrite(POWER_SWITCH_PIN, LOW);

  // WiFi connection
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.println("Connecting to WiFi...");
  }

  Serial.println("WiFi Connected!");
  Serial.print("IP Address: ");
  Serial.println(WiFi.localIP());

  // Start HTTP server for testing
  server.on("/", []() {
    String html = "<h1>ESP8266 Solar System</h1>";
    html += "<p>WebSocket Server: ws://" + WiFi.localIP().toString() + ":8080</p>";
    html += "<p>Solar: " + String(solarVoltage) + "V</p>";
    html += "<p>Battery: " + String(batteryVoltage) + "V</p>";
    html += "<p>Pump: " + String(pumpStatus ? "ON" : "OFF") + "</p>";
    server.send(200, "text/html", html);
  });
  
  server.begin();
  Serial.println("HTTP server started on port 80");
  
  webSocket.begin();
  webSocket.onEvent(webSocketEvent);
  Serial.println("WebSocket server started on port 8080");
}

void loop() {
  server.handleClient();
  webSocket.loop();

  unsigned long currentTime = millis();

  if (currentTime - lastSensorRead >= 1000) {
    readSensors();
    
    // Only run auto control in Auto mode
    if (operationMode == "Auto") {
      autoControl();
    }
    
    lastSensorRead = currentTime;
  }

  if (currentTime - lastDataSend >= 2000) {
    sendSensorData();
    lastDataSend = currentTime;
  }
}

// Generate random voltages between 0–5V
void readSensors() {
  solarVoltage   = random(0, 500) / 100.0;  // 0.00 - 5.00V
  batteryVoltage = random(0, 500) / 100.0;  // 0.00 - 5.00V

  Serial.print("Solar: ");
  Serial.print(solarVoltage);
  Serial.print(" V | Battery: ");
  Serial.print(batteryVoltage);
  Serial.println(" V");
}

void autoControl() {
  if (operationMode == "Auto") {
    // Power source change
    if (solarVoltage >= solarHighThreshold) {
      powerSource = "Solar";
      digitalWrite(POWER_SWITCH_PIN, LOW);
    } else if (solarVoltage <= solarLowThreshold) {
      powerSource = "Backup";
      digitalWrite(POWER_SWITCH_PIN, HIGH);
    }

    // Pump ON/OFF logic - only in Auto mode
    if (batteryVoltage > 2.5 && (solarVoltage > 3.0 || powerSource == "Backup")) {
      if (!pumpStatus) {
        pumpStatus = true;
        digitalWrite(PUMP_RELAY_PIN, HIGH);
        Serial.println("Auto: Pump turned ON");
      }
    } else if (batteryVoltage < 2.0) {
      if (pumpStatus) {
        pumpStatus = false;
        digitalWrite(PUMP_RELAY_PIN, LOW);
        Serial.println("Auto: Pump turned OFF");
      }
    }
  }
  // Manual mode: No automatic pump control
}

// Send data to Web UI
void sendSensorData() {
  DynamicJsonDocument doc(512);

  doc["solarVoltage"] = solarVoltage;
  doc["batteryVoltage"] = batteryVoltage;
  doc["pumpStatus"] = pumpStatus ? "ON" : "OFF";
  doc["powerSource"] = powerSource;
  doc["mode"] = operationMode;
  doc["timestamp"] = millis();

  String jsonString;
  serializeJson(doc, jsonString);

  webSocket.broadcastTXT(jsonString);
}

// WebSocket commands
void webSocketEvent(uint8_t num, WStype_t type, uint8_t * payload, size_t length) {
  switch (type) {

    case WStype_DISCONNECTED:
      Serial.printf("[%u] Disconnected!\n", num);
      break;

    case WStype_CONNECTED: {
      IPAddress ip = webSocket.remoteIP(num);
      Serial.printf("[%u] Connected from %d.%d.%d.%d\n", num, ip[0], ip[1], ip[2], ip[3]);
      sendSensorData();
      break;
    }

    case WStype_TEXT: {
      Serial.printf("[%u] Received: %s\n", num, payload);
      
      DynamicJsonDocument doc(512);
      deserializeJson(doc, payload);

      String action = doc["action"];

      if (action == "togglePump") {
        pumpStatus = (doc["value"] == "ON");
        digitalWrite(PUMP_RELAY_PIN, pumpStatus ? HIGH : LOW);
        Serial.println("Pump toggled: " + String(pumpStatus ? "ON" : "OFF"));
      }

      else if (action == "setMode") {
        operationMode = doc["value"].as<String>();
        Serial.println("*** MODE CHANGED TO: " + operationMode + " ***");
        if (operationMode == "Manual") {
          Serial.println("Auto control DISABLED - Manual control active");
        } else {
          Serial.println("Auto control ENABLED");
        }
      }

      else if (action == "pumpControl") {
        pumpStatus = (doc["value"] == "ON");
        digitalWrite(PUMP_RELAY_PIN, pumpStatus ? HIGH : LOW);
        Serial.println("Pump control: " + String(pumpStatus ? "ON" : "OFF"));
      }

      else if (action == "switchPower") {
        powerSource = doc["value"].as<String>();
        digitalWrite(POWER_SWITCH_PIN, (powerSource == "Backup") ? HIGH : LOW);
        Serial.println("Power switched to: " + powerSource);
      }

      else if (action == "saveThresholds") {
        solarHighThreshold = doc["solarHigh"];
        solarLowThreshold = doc["solarLow"];
        Serial.println("Thresholds updated");
      }

      sendSensorData();
      break;
    }
  }
}