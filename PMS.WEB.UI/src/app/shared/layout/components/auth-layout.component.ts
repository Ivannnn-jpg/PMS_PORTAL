import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-auth-layout',
  imports: [RouterOutlet],
  template: `
    <div class="auth-layout">
      <div class="container-fluid vh-100 overflow-hidden">
        <div class="row h-100 g-0">

          <!-- ── Left Panel ── -->
          <div class="col-md-7 d-none d-md-flex flex-column justify-content-between left-panel">

            <!-- Brand -->
            <div class="brand-section d-flex align-items-center gap-3">
              <div class="brand-logo-wrap">
                <img src="assets/images/brand/pms.png" alt="Pampanga Medical Society" class="brand-logo-img" />
              </div>
              <div>
                <h5 class="org-name">Pampanga Medical Society</h5>
                <div class="brand-divider"></div>
                <p class="portal-label">Member Portal System</p>
              </div>
            </div>

            <!-- Hero text -->
            <div class="hero-section">
              <span class="hero-line">Integrated</span>
              <span class="hero-line hero-line--mid">Membership &amp;</span>
              <span class="hero-line hero-line--dim">CPD Management</span>
              <hr class="hero-divider" />
              <p class="hero-tagline">Stability through innovation</p>
            </div>

            <!-- Footer -->
            <div class="footer-text">Authorized Access Only</div>
          </div>

          <!-- ── Right Panel ── -->
          <div class="col-md-5 d-flex align-items-center justify-content-center right-panel">
            <router-outlet></router-outlet>
          </div>

        </div>
      </div>
    </div>
  `,
  styles: [`
    /* ─── Left Panel ─────────────────────────────────────────────────────────── */
    .left-panel {
      background: linear-gradient(148deg, #001a12 0%, #002d1e 30%, #004d35 65%, #006b4a 100%);
      padding: 2.5rem;
      position: relative;
      overflow: hidden;
    }

    .left-panel::before,
    .left-panel::after {
      content: '';
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
    }

    .left-panel::before {
      width: 520px;
      height: 520px;
      background: radial-gradient(circle, rgba(0, 167, 111, 0.22) 0%, transparent 70%);
      top: -15%;
      right: -18%;
    }

    .left-panel::after {
      width: 380px;
      height: 380px;
      background: radial-gradient(circle, rgba(0, 120, 103, 0.18) 0%, transparent 70%);
      bottom: -12%;
      left: -10%;
    }

    /* ─── Brand ──────────────────────────────────────────────────────────────── */
    .brand-section {
      position: relative;
      z-index: 1;
    }

    .brand-logo-wrap {
      width: 10rem;
      height: 10rem;
      border-radius: 50%;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      animation: logoRing 5s ease-in-out infinite alternate;
    }

    @keyframes logoRing {
      from { filter: drop-shadow(0 0 6px rgba(0,200,140,0.4)); }
      to   { filter: drop-shadow(0 0 16px rgba(0,200,140,0.75)); }
    }

    .brand-logo-img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      display: block;
      mix-blend-mode: screen;
    }

    .org-name {
      font-family: 'Playfair Display SC', serif;
      font-size: 1.75rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.03em;
      line-height: 1.2;
      color: white;
      margin: 0;
    }

    .brand-divider {
      height: 1.5px;
      width: 100%;
      background: linear-gradient(90deg, rgba(255,255,255,0.35), transparent);
      margin: 0.35rem 0;
    }

    .portal-label {
      font-size: 0.85rem;
      font-weight: 700;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      color: rgba(0, 200, 140, 0.85);
      margin: 0;
    }

    /* ─── Hero ───────────────────────────────────────────────────────────────── */
    .hero-section {
      position: relative;
      z-index: 1;
      padding: 0 1.5rem;
      margin-top: -5rem;
    }

    .hero-line {
      display: block;
      font-size: clamp(2rem, 4.5vw, 3.25rem);
      font-weight: 800;
      color: white;
      line-height: 1.1;
      letter-spacing: -0.035em;
    }

    .hero-line--mid { color: rgba(255, 255, 255, 0.82); }
    .hero-line--dim { color: rgba(255, 255, 255, 0.6); }

    .hero-divider {
      width: 3rem;
      height: 3px;
      background: linear-gradient(90deg, rgba(0, 200, 130, 0.7), transparent);
      border: none;
      border-radius: 100px;
      margin: 1.5rem 0 1rem;
    }

    .hero-tagline {
      font-size: 0.7rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.38);
      margin: 0;
    }

    /* ─── Footer ─────────────────────────────────────────────────────────────── */
    .footer-text {
      position: relative;
      z-index: 1;
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.28);
    }

    /* ─── Right Panel ────────────────────────────────────────────────────────── */
    .right-panel {
      background-color: #f8fafb;
      position: relative;
      overflow-y: auto;
    }

    .right-panel::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, #00a76f, #007867, #004b50);
      z-index: 10;
    }

    :host ::ng-deep .container,
    :host ::ng-deep .container-fluid {
      --ds-gutter-x: 0 !important;
    }
  `],
})
export class AuthLayoutComponent {}
