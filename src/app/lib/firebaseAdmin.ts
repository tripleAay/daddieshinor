import { App, cert, getApps, initializeApp } from "firebase-admin/app";
import { getAppCheck } from "firebase-admin/app-check";
import { getFirestore } from "firebase-admin/firestore";

function getRequiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
}

function getAdminApp(): App {
  const appName = "daddieshinor-admin";

  const existingApp = getApps().find(
    (app) => app.name === appName
  );

  if (existingApp) {
    return existingApp;
  }

  const projectId = getRequiredEnv("FIREBASE_PROJECT_ID");
  const clientEmail = getRequiredEnv("FIREBASE_CLIENT_EMAIL");
  const privateKey = getRequiredEnv("FIREBASE_PRIVATE_KEY")
    .replace(/\\n/g, "\n");

  return initializeApp(
    {
      projectId,
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    },
    appName
  );
}

export function getAdminDb() {
  return getFirestore(getAdminApp());
}

export function getAdminAppCheck() {
  return getAppCheck(getAdminApp());
}