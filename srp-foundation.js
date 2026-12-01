
/* ==========================================================
   SRP QUIZ — PROJECT FOUNDATION
   Phase 01 | Part 01
   Version: 0.1.0
   No external libraries required.
========================================================== */

(function (window, document) {
  "use strict";

  // Prevent accidental duplicate initialization.
  if (window.SRP && window.SRP.initialized) {
    console.info("SRP Foundation already initialized.");
    return;
  }

  const VERSION = "0.1.0";
  const STORAGE_PREFIX = "srp_quiz_";

  // --------------------------------------------------------
  // 1. APPLICATION CONFIGURATION
  // --------------------------------------------------------

  const CONFIG = Object.freeze({
    appName: "SRP QUIZ",
    version: VERSION,
    environment: "production",
    currency: "INR",

    subscriptions: {
      normal: {
        name: "Normal",
        monthly: 0,
        annually: 0,
        advertisements: true
      },

      premium: {
        name: "Premium",
        monthly: 50,
        annually: 500,
        advertisements: false
      },

      extraPremium: {
        name: "Extra Premium",
        monthly: 120,
        annually: 1300,
        advertisements: false
      }
    },

    trial: {
      enabled: true,
      onePerAccount: true,
      durationDays: null,
      verificationRequired: true
    },

    support: {
      responsive: true,
      mobile: true,
      tablet: true,
      desktop: true
    }
  });

  // --------------------------------------------------------
  // 2. FEATURE REGISTRY
  // --------------------------------------------------------

  const FEATURES = Object.freeze({
    homepage: true,
    quizEngine: true,
    questionBank: true,

    authentication: false,
    subscriptions: false,
    payments: false,

    tournaments: false,
    championships: false,

    aiTutor: false,
    aiVideos: false,

    advertisements: false,
    adminDashboard: false,

    analytics: false,
    pyqCentre: false
  });

  // These flags indicate development readiness.
  // They do not claim that unfinished services work.

  // --------------------------------------------------------
  // 3. SAFE LOCAL STORAGE
  // --------------------------------------------------------

  const storage = Object.freeze({

    get(key, fallback = null) {
      try {
        const value = localStorage.getItem(
          STORAGE_PREFIX + key
        );

        return value === null
          ? fallback
          : JSON.parse(value);

      } catch (error) {
        console.warn("SRP storage read failed:", error);
        return fallback;
      }
    },

    set(key, value) {
      try {
        localStorage.setItem(
          STORAGE_PREFIX + key,
          JSON.stringify(value)
        );

        return true;

      } catch (error) {
        console.warn("SRP storage write failed:", error);
        return false;
      }
    },

    remove(key) {
      try {
        localStorage.removeItem(
          STORAGE_PREFIX + key
        );

        return true;

      } catch (error) {
        console.warn("SRP storage removal failed:", error);
        return false;
      }
    },

    clearNamespace() {
      try {
        const keys = [];

        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);

          if (key && key.startsWith(STORAGE_PREFIX)) {
            keys.push(key);
          }
        }

        keys.forEach(key => localStorage.removeItem(key));

        return true;

      } catch (error) {
        console.warn("SRP storage cleanup failed:", error);
        return false;
      }
    }
  });

  // --------------------------------------------------------
  // 4. DEVICE INFORMATION
  // --------------------------------------------------------

  function getDeviceInfo() {
    const width = window.innerWidth;

    let category = "desktop";

    if (width <= 600) {
      category = "mobile";
    } else if (width <= 1024) {
      category = "tablet";
    }

    return Object.freeze({
      category: category,
      width: width,
      height: window.innerHeight,
      online: navigator.onLine,
      language: navigator.language || "en"
    });
  }

  // --------------------------------------------------------
  // 5. APPLICATION UTILITIES
  // --------------------------------------------------------

  const utils = Object.freeze({

    formatPrice(amount) {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: CONFIG.currency,
        maximumFractionDigits: 0
      }).format(amount);
    },

    isValidEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        String(email || "").trim()
      );
    },

    createId(prefix = "srp") {
      const randomPart = window.crypto &&
        typeof window.crypto.randomUUID === "function"
          ? window.crypto.randomUUID()
          : Date.now() + "-" +
            Math.random().toString(36).slice(2);

      return prefix + "-" + randomPart;
    },

    getTimestamp() {
      return new Date().toISOString();
    }
  });

  // --------------------------------------------------------
  // 6. FOUNDATION DIAGNOSTICS
  // --------------------------------------------------------

  function diagnostics() {
    return {
      application: CONFIG.appName,
      version: VERSION,
      initialized: true,
      device: getDeviceInfo(),
      storageAvailable: (() => {
        try {
          const key = STORAGE_PREFIX + "test";
          localStorage.setItem(key, "1");
          localStorage.removeItem(key);
          return true;
        } catch (error) {
          return false;
        }
      })(),
      featureRegistry: FEATURES
    };
  }

  // --------------------------------------------------------
  // 7. PUBLIC SRP APPLICATION NAMESPACE
  // --------------------------------------------------------

  const SRP = Object.freeze({

    initialized: true,

    version: VERSION,

    config: CONFIG,

    features: FEATURES,

    storage: storage,

    utils: utils,

    getDeviceInfo: getDeviceInfo,

    diagnostics: diagnostics,

    ready: true
  });
   
  // --------------------------------------------------------
  // 8. REGISTER APPLICATION
  // --------------------------------------------------------

  Object.defineProperty(window, "SRP", {
    value: SRP,
    writable: false,
    configurable: false,
    enumerable: true
  });

  console.info(
    "%c SRP QUIZ FOUNDATION READY ",
    "background:#111827;color:#D6AE62;font-weight:bold;padding:8px;"
  );

  console.info("Version:", VERSION);
  console.info("Device:", getDeviceInfo().category);

})(window, document);
