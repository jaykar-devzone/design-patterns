// Object Pool Design pattern

/**
 * Must Have 1. Single tone pool manager obj and thread safty
 * !Link: https://notebook.zohopublic.in/public/notes/dcr5za494c035adb441818e2bc20485b4de58
 */

class DBConnection {
  myconnection: unknown;
  dbConnection() {
    try {
      // create new db connection
      this.myconnection = "new DBconnection";
      return this.myconnection;
    } catch (e) {
      console.log("Failed to connect with db");
    }
    return null;
  }
}

class ObjectPoolManager {
  private freedbConnection: Array<DBConnection> = [];
  private inUseDbConnection: Array<DBConnection> = [];
  private minumumPoolSize = 3;
  private maximumPoolSize = 6;
  private poolManagerObj: ObjectPoolManager | null = null;
  private isLocked: boolean = false;

  constructor() {
    for (let i = 0; i < this.minumumPoolSize; i++) {
      this.freedbConnection.push(new DBConnection());
    }
  }

  private acquireLock(): void {
    while (this.isLocked) {
      // Wait until lock is released
    }
    this.isLocked = true;
  }

  private releaseLock(): void {
    this.isLocked = false;
  }

  getInstance() {
    if (!this.poolManagerObj) {
      this.poolManagerObj = new ObjectPoolManager();
    }
    return this.poolManagerObj;
  }

  getDbConnection(): DBConnection | null {
    // Apply a lock
    this.acquireLock();

    try {
      // max used then return null
      if (this.inUseDbConnection.length === this.maximumPoolSize) {
        console.log("Max DB connection used try again later");
        return null;
      }

      // If free then return
      if (this.freedbConnection.length > 0) {
        const newDbConnection = this.freedbConnection.pop() as DBConnection;
        this.inUseDbConnection.push(newDbConnection);
        return newDbConnection;
      }

      let newConnect = new DBConnection();
      this.inUseDbConnection.push(newConnect);
      return newConnect;
    } finally {
      // Release the lock
      this.releaseLock();
    }
  }

  releaseTheConnection(dbConnection: DBConnection) {
    // apply lock
    this.acquireLock();

    try {
      // Remove it from inUseDbConnection and move to freedbConnection
      const index = this.inUseDbConnection.indexOf(dbConnection);
      if (index !== -1) {
        this.inUseDbConnection.splice(index, 1);
        this.freedbConnection.push(dbConnection);
        console.log("DB connection released successfully");
      } else {
        console.log("Connection not found in in-use pool");
      }
    } finally {
      // release lock
      this.releaseLock();
    }
  }
}

// Client / Usage Demo
const poolManager = new ObjectPoolManager();
const pool = poolManager.getInstance();

const conn1 = pool.getDbConnection();
const conn2 = pool.getDbConnection();
const conn3 = pool.getDbConnection();
const conn4 = pool.getDbConnection();
const conn5 = pool.getDbConnection();
const conn6 = pool.getDbConnection();
const conn7 = pool.getDbConnection(); // Should hit max connection limit

if (conn1) {
  pool.releaseTheConnection(conn1);
}

const conn8 = pool.getDbConnection(); // Should now get a connection from free pool
