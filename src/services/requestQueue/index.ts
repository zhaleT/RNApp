// RequestQueue.js

import {syncAllData} from '../sqllite/db';
import {saveUserMesocycleAllDB} from '../userMesocycleAllDB';

class RequestQueue {
  private queue: (() => Promise<void>)[];
  private isProcessing: boolean;

  constructor() {
    this.queue = [];
    this.isProcessing = false;
  }

  enqueue(request) {
    this.queue.push(request);
    this.processQueue();
  }
  async processQueue() {
    if (this.isProcessing) return;
    this.isProcessing = true;
    await syncAllData();
    // await saveUserMesocycleAllDB();
    this.isProcessing = false;
  }
}

export default RequestQueue;
