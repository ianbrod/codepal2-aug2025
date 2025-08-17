interface VSCodeApi {
  postMessage(message: any): void;
  getState(): any;
  setState(state: any): void;
}

declare global {
  interface Window {
    acquireVsCodeApi?: () => VSCodeApi;
  }
}

class MockVSCodeApi implements VSCodeApi {
  private state: any = null;

  postMessage(message: any): void {
    console.log('Mock VSCode API - postMessage:', message);
    // Simple mock - just log for now to avoid runtime errors
  }

  getState(): any {
    return this.state;
  }

  setState(state: any): void {
    this.state = state;
  }
}

let vscodeApi: VSCodeApi;

export function getVSCodeApi(): VSCodeApi {
  if (!vscodeApi) {
    if (window.acquireVsCodeApi) {
      vscodeApi = window.acquireVsCodeApi();
    } else {
      vscodeApi = new MockVSCodeApi();
    }
  }
  return vscodeApi;
}

export function postMessage(message: any): void {
  getVSCodeApi().postMessage(message);
}
