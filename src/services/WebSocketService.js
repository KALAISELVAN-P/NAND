class WebSocketService {
  constructor() {
    this.ws = null;
    this.listeners = new Map();
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectInterval = 3000;
  }

  connect(ip, port = 81) {
    const wsUrl = `ws://${ip}:${port}`;
    console.log('Attempting to connect to:', wsUrl);
    
    // Close existing connection
    if (this.ws) {
      this.ws.close();
    }
    
    try {
      this.ws = new WebSocket(wsUrl);
      
      // Set connection timeout
      setTimeout(() => {
        if (this.ws && this.ws.readyState === WebSocket.CONNECTING) {
          console.log('Connection timeout - closing WebSocket');
          this.ws.close();
        }
      }, 10000);
      
      this.ws.onopen = () => {
        console.log('Connected to ESP8266 at', wsUrl);
        this.reconnectAttempts = 0;
        this.notifyListeners('connection', { status: 'connected' });
      };

      this.ws.onmessage = (event) => {
        console.log('Received data from ESP8266:', event.data);
        try {
          const data = JSON.parse(event.data);
          this.notifyListeners('data', data);
        } catch (error) {
          console.error('Error parsing WebSocket data:', error);
        }
      };

      this.ws.onclose = (event) => {
        console.log('WebSocket connection closed. Code:', event.code, 'Reason:', event.reason);
        this.notifyListeners('connection', { status: 'disconnected' });
        this.attemptReconnect(ip, port);
      };

      this.ws.onerror = (error) => {
        console.error('WebSocket connection error:', error);
        console.log('Make sure ESP8266 is powered on and connected to WiFi');
        this.notifyListeners('error', error);
      };

    } catch (error) {
      console.error('Failed to create WebSocket connection:', error);
    }
  }

  attemptReconnect(ip, port) {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
      
      setTimeout(() => {
        this.connect(ip, port);
      }, this.reconnectInterval);
    }
  }

  sendCommand(command) {
    console.log('WebSocket state:', this.ws ? this.ws.readyState : 'null');
    console.log('WebSocket OPEN constant:', WebSocket.OPEN);
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      console.log('Sending command to ESP8266:', command);
      this.ws.send(JSON.stringify(command));
    } else {
      console.error('WebSocket not connected. State:', this.ws ? this.ws.readyState : 'WebSocket is null');
      alert('Not connected to ESP8266! Please connect first.');
    }
  }

  subscribe(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  unsubscribe(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  notifyListeners(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

export default new WebSocketService();