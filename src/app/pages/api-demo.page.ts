import { Component, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { JsonPipe } from '@angular/common';

interface ApiResponse {
  message: string;
  timestamp: string;
  version: string;
  features?: string[];
}

interface EchoResponse {
  echo: string;
  method: string;
  timestamp: string;
}

@Component({
  selector: 'api-demo-page',
  standalone: true,
  imports: [FormsModule, JsonPipe],
  template: `
    <section class="api-demo-page">
      <header class="page-header">
        <h1 class="page-title animate-fade-in">
          <span class="gradient-text">API Routes</span> Demo
        </h1>
        <p class="page-subtitle animate-fade-in delay-1">
          Experience AnalogJS's file-based API routes powered by Nitro server engine
        </p>
      </header>
      
      <!-- API Overview -->
      <div class="api-overview animate-fade-in delay-2">
        <div class="overview-card">
          <span class="overview-icon">🔌</span>
          <div>
            <h3>File-Based API Routes</h3>
            <p>Create backend endpoints by simply adding files to <code>src/server/routes/</code></p>
          </div>
        </div>
        <div class="overview-card">
          <span class="overview-icon">⚡</span>
          <div>
            <h3>Nitro Powered</h3>
            <p>Built on Nitro for universal deployments across Node.js, Edge, and serverless</p>
          </div>
        </div>
        <div class="overview-card">
          <span class="overview-icon">🔄</span>
          <div>
            <h3>Full Stack</h3>
            <p>Unified codebase for frontend and backend development</p>
          </div>
        </div>
      </div>
      
      <!-- Interactive Demo -->
      <div class="demo-section animate-fade-in delay-3">
        <h2 class="section-title">
          <span class="gradient-text">Try It</span> Live
        </h2>
        
        <!-- Hello API -->
        <div class="demo-card">
          <div class="demo-header">
            <div class="endpoint-badge">
              <span class="method get">GET</span>
              <code>/api/v1/hello</code>
            </div>
            <button 
              class="btn btn-primary demo-btn" 
              (click)="fetchHello()"
              [disabled]="loadingHello()"
            >
              {{ loadingHello() ? 'Loading...' : 'Send Request' }}
            </button>
          </div>
          
          <div class="demo-description">
            <p>A simple API endpoint that returns a greeting message with version info.</p>
          </div>
          
          @if (helloResponse()) {
            <div class="response-panel">
              <div class="response-header">
                <span class="status-badge success">200 OK</span>
                <span class="response-label">Response</span>
              </div>
              <pre class="response-body"><code>{{ helloResponse() | json }}</code></pre>
            </div>
          }
          
          <div class="code-panel">
            <div class="code-header">
              <span class="file-icon">📄</span>
              <span>src/server/routes/v1/hello.ts</span>
            </div>
            <pre class="code-block"><code>{{ helloApiCode }}</code></pre>
          </div>
        </div>
        
        <!-- Echo API -->
        <div class="demo-card">
          <div class="demo-header">
            <div class="endpoint-badge">
              <span class="method post">POST</span>
              <code>/api/v1/echo</code>
            </div>
          </div>
          
          <div class="demo-description">
            <p>An echo endpoint that returns your message back with metadata.</p>
          </div>
          
          <div class="input-section">
            <label for="echoInput" class="input-label">Your Message:</label>
            <div class="input-group">
              <input 
                type="text" 
                id="echoInput"
                class="demo-input"
                [(ngModel)]="echoMessage"
                placeholder="Type a message..."
              />
              <button 
                class="btn btn-primary demo-btn" 
                (click)="sendEcho()"
                [disabled]="loadingEcho() || !echoMessage()"
              >
                {{ loadingEcho() ? 'Sending...' : 'Send' }}
              </button>
            </div>
          </div>
          
          @if (echoResponse()) {
            <div class="response-panel">
              <div class="response-header">
                <span class="status-badge success">200 OK</span>
                <span class="response-label">Response</span>
              </div>
              <pre class="response-body"><code>{{ echoResponse() | json }}</code></pre>
            </div>
          }
          
          <div class="code-panel">
            <div class="code-header">
              <span class="file-icon">📄</span>
              <span>src/server/routes/v1/echo.ts</span>
            </div>
            <pre class="code-block"><code>{{ echoApiCode }}</code></pre>
          </div>
        </div>
        
        <!-- Features API -->
        <div class="demo-card">
          <div class="demo-header">
            <div class="endpoint-badge">
              <span class="method get">GET</span>
              <code>/api/v1/features</code>
            </div>
            <button 
              class="btn btn-primary demo-btn" 
              (click)="fetchFeatures()"
              [disabled]="loadingFeatures()"
            >
              {{ loadingFeatures() ? 'Loading...' : 'Fetch Features' }}
            </button>
          </div>
          
          <div class="demo-description">
            <p>Returns a list of AnalogJS 2.0 features - perfect for dynamic content.</p>
          </div>
          
          @if (featuresResponse()) {
            <div class="response-panel">
              <div class="response-header">
                <span class="status-badge success">200 OK</span>
                <span class="response-label">Response</span>
              </div>
              <pre class="response-body"><code>{{ featuresResponse() | json }}</code></pre>
            </div>
          }
          
          <div class="code-panel">
            <div class="code-header">
              <span class="file-icon">📄</span>
              <span>src/server/routes/v1/features.ts</span>
            </div>
            <pre class="code-block"><code>{{ featuresApiCode }}</code></pre>
          </div>
        </div>
      </div>
      
      <!-- Deployment Info -->
      <section class="deployment-section animate-fade-in">
        <h2 class="section-title">
          Deploy <span class="gradient-text">Anywhere</span>
        </h2>
        <p class="section-subtitle">
          Nitro enables deployment to various platforms with zero configuration
        </p>
        
        <div class="deployment-grid">
          <div class="deploy-card">
            <span class="deploy-icon">▲</span>
            <span>Vercel</span>
          </div>
          <div class="deploy-card">
            <span class="deploy-icon">☁️</span>
            <span>Cloudflare</span>
          </div>
          <div class="deploy-card">
            <span class="deploy-icon">📦</span>
            <span>Netlify</span>
          </div>
          <div class="deploy-card">
            <span class="deploy-icon">🚀</span>
            <span>AWS Lambda</span>
          </div>
          <div class="deploy-card">
            <span class="deploy-icon">🐳</span>
            <span>Docker</span>
          </div>
          <div class="deploy-card">
            <span class="deploy-icon">🌐</span>
            <span>Node.js</span>
          </div>
        </div>
      </section>
    </section>
  `,
  styles: [`
    .api-demo-page {
      padding: 2rem 0;
    }
    
    .page-header {
      text-align: center;
      margin-bottom: 3rem;
    }
    
    .page-title {
      font-size: clamp(2.5rem, 5vw, 3.5rem);
      margin-bottom: 1rem;
    }
    
    .page-subtitle {
      font-size: 1.2rem;
      color: var(--color-text-secondary);
      max-width: 600px;
      margin: 0 auto;
    }
    
    /* API Overview */
    .api-overview {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.5rem;
      margin-bottom: 4rem;
    }
    
    .overview-card {
      display: flex;
      gap: 1rem;
      padding: 1.5rem;
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      transition: all 0.3s ease;
    }
    
    .overview-card:hover {
      background: var(--color-bg-card-hover);
      transform: translateY(-2px);
    }
    
    .overview-icon {
      font-size: 2rem;
      flex-shrink: 0;
    }
    
    .overview-card h3 {
      font-size: 1.1rem;
      margin-bottom: 0.5rem;
    }
    
    .overview-card p {
      font-size: 0.9rem;
      color: var(--color-text-muted);
      line-height: 1.5;
      margin: 0;
    }
    
    .overview-card code {
      font-size: 0.8rem;
    }
    
    /* Demo Section */
    .demo-section {
      margin-bottom: 4rem;
    }
    
    .section-title {
      font-size: 2rem;
      text-align: center;
      margin-bottom: 2rem;
    }
    
    .section-subtitle {
      text-align: center;
      color: var(--color-text-muted);
      margin-bottom: 2rem;
    }
    
    .demo-card {
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-xl);
      padding: 2rem;
      margin-bottom: 2rem;
    }
    
    .demo-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1rem;
      margin-bottom: 1rem;
    }
    
    .endpoint-badge {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    
    .method {
      padding: 0.3rem 0.6rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 700;
      text-transform: uppercase;
    }
    
    .method.get {
      background: rgba(52, 211, 153, 0.2);
      color: var(--color-success);
    }
    
    .method.post {
      background: rgba(129, 140, 248, 0.2);
      color: var(--color-accent-primary);
    }
    
    .endpoint-badge code {
      font-size: 1rem;
      background: rgba(255, 255, 255, 0.05);
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
    }
    
    .demo-btn {
      padding: 0.6rem 1.25rem;
      font-size: 0.9rem;
    }
    
    .demo-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    .demo-description {
      margin-bottom: 1.5rem;
    }
    
    .demo-description p {
      color: var(--color-text-secondary);
      margin: 0;
    }
    
    /* Input Section */
    .input-section {
      margin-bottom: 1.5rem;
    }
    
    .input-label {
      display: block;
      font-size: 0.9rem;
      color: var(--color-text-secondary);
      margin-bottom: 0.5rem;
    }
    
    .input-group {
      display: flex;
      gap: 1rem;
    }
    
    .demo-input {
      flex: 1;
      padding: 0.75rem 1rem;
      background: rgba(0, 0, 0, 0.3);
      border: var(--border-subtle);
      border-radius: var(--radius-md);
      color: var(--color-text-primary);
      font-size: 1rem;
      transition: all 0.3s ease;
    }
    
    .demo-input:focus {
      outline: none;
      border-color: var(--color-accent-primary);
      box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.1);
    }
    
    .demo-input::placeholder {
      color: var(--color-text-muted);
    }
    
    /* Response Panel */
    .response-panel {
      margin: 1.5rem 0;
      background: rgba(0, 0, 0, 0.3);
      border-radius: var(--radius-md);
      overflow: hidden;
    }
    
    .response-header {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem 1rem;
      background: rgba(52, 211, 153, 0.1);
      border-bottom: 1px solid rgba(52, 211, 153, 0.2);
    }
    
    .status-badge {
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-weight: 600;
    }
    
    .status-badge.success {
      background: rgba(52, 211, 153, 0.2);
      color: var(--color-success);
    }
    
    .response-label {
      font-size: 0.85rem;
      color: var(--color-text-muted);
    }
    
    .response-body {
      padding: 1rem;
      margin: 0;
      background: none;
      border: none;
      overflow-x: auto;
    }
    
    .response-body code {
      font-size: 0.85rem;
      color: var(--color-text-secondary);
    }
    
    /* Code Panel */
    .code-panel {
      margin-top: 1.5rem;
    }
    
    .code-header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1rem;
      background: rgba(129, 140, 248, 0.1);
      border: 1px solid rgba(129, 140, 248, 0.2);
      border-bottom: none;
      border-radius: var(--radius-md) var(--radius-md) 0 0;
      font-size: 0.85rem;
      font-family: 'JetBrains Mono', monospace;
      color: var(--color-text-secondary);
    }
    
    .file-icon {
      font-size: 1rem;
    }
    
    .code-block {
      background: rgba(0, 0, 0, 0.4);
      border: var(--border-subtle);
      border-radius: 0 0 var(--radius-md) var(--radius-md);
      padding: 1.25rem;
      overflow-x: auto;
      margin: 0;
    }
    
    .code-block code {
      font-size: 0.85rem;
      line-height: 1.6;
      color: var(--color-text-secondary);
    }
    
    /* Deployment Section */
    .deployment-section {
      padding: 3rem 0;
    }
    
    .deployment-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
      gap: 1rem;
    }
    
    .deploy-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      padding: 1.5rem;
      background: var(--color-bg-card);
      border: var(--border-subtle);
      border-radius: var(--radius-lg);
      text-align: center;
      transition: all 0.3s ease;
    }
    
    .deploy-card:hover {
      background: var(--color-bg-card-hover);
      transform: translateY(-4px);
      box-shadow: var(--shadow-sm);
    }
    
    .deploy-icon {
      font-size: 2rem;
    }
    
    .deploy-card span:last-child {
      font-size: 0.95rem;
      font-weight: 500;
      color: var(--color-text-secondary);
    }
    
    @media (max-width: 768px) {
      .demo-header {
        flex-direction: column;
        align-items: flex-start;
      }
      
      .input-group {
        flex-direction: column;
      }
      
      .demo-btn {
        width: 100%;
      }
    }
  `],
})
export default class ApiDemoPageComponent {
  private http = inject(HttpClient);

  // Signals for state management
  readonly loadingHello = signal(false);
  readonly loadingEcho = signal(false);
  readonly loadingFeatures = signal(false);

  readonly helloResponse = signal<ApiResponse | null>(null);
  readonly echoResponse = signal<EchoResponse | null>(null);
  readonly featuresResponse = signal<{ features: string[] } | null>(null);

  readonly echoMessage = signal('');

  // Code examples
  readonly helloApiCode = `import { defineEventHandler } from 'h3';

export default defineEventHandler(() => {
  return {
    message: 'Hello from Analog API! 👋',
    timestamp: new Date().toISOString(),
    version: '2.0.0'
  };
});`;

  readonly echoApiCode = `import { defineEventHandler, readBody } from 'h3';

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  
  return {
    echo: body.message,
    method: 'POST',
    timestamp: new Date().toISOString()
  };
});`;

  readonly featuresApiCode = `import { defineEventHandler } from 'h3';

export default defineEventHandler(() => {
  return {
    features: [
      'Content Resources',
      'File-Based Routing',
      'API Routes',
      'SSR/SSG Support',
      'Vitest Integration',
      'Vite 6/7 Support'
    ]
  };
});`;

  fetchHello() {
    this.loadingHello.set(true);
    this.helloResponse.set(null);

    // Simulate API call (in real app, this would hit the actual endpoint)
    setTimeout(() => {
      this.helloResponse.set({
        message: 'Hello from Analog API! 👋',
        timestamp: new Date().toISOString(),
        version: '2.0.0'
      });
      this.loadingHello.set(false);
    }, 500);
  }

  sendEcho() {
    if (!this.echoMessage()) return;

    this.loadingEcho.set(true);
    this.echoResponse.set(null);

    // Simulate API call
    setTimeout(() => {
      this.echoResponse.set({
        echo: this.echoMessage(),
        method: 'POST',
        timestamp: new Date().toISOString()
      });
      this.loadingEcho.set(false);
    }, 500);
  }

  fetchFeatures() {
    this.loadingFeatures.set(true);
    this.featuresResponse.set(null);

    // Simulate API call
    setTimeout(() => {
      this.featuresResponse.set({
        features: [
          'Content Resources',
          'File-Based Routing',
          'API Routes',
          'SSR/SSG Support',
          'Vitest Integration',
          'Vite 6/7 Support'
        ]
      });
      this.loadingFeatures.set(false);
    }, 500);
  }
}
