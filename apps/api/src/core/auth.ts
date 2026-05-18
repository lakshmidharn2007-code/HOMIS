import { createPrivateKey, createPublicKey, generateKeyPairSync } from "node:crypto";

import { SignJWT, jwtVerify } from "jose";

import type { AuthClaims } from "@hospital/types";

import { env } from "./env.js";
import { UnauthorizedError } from "./errors.js";

type JwtPayloadClaims = AuthClaims & Record<string, unknown>;

const generatedKeys =
  env.JWT_PRIVATE_KEY === "DEV_GENERATE_KEYPAIR" || env.JWT_PUBLIC_KEY === "DEV_GENERATE_KEYPAIR"
    ? generateKeyPairSync("rsa", { modulusLength: 2048 })
    : undefined;

const privateKey = generatedKeys?.privateKey ?? createPrivateKey(env.JWT_PRIVATE_KEY);
const publicKey = generatedKeys?.publicKey ?? createPublicKey(env.JWT_PUBLIC_KEY);

export async function signAccessToken(
  claims: AuthClaims,
  expiresIn: "2h" | "8h"
): Promise<string> {
  return new SignJWT(claims as JwtPayloadClaims)
    .setProtectedHeader({ alg: "RS256" })
    .setIssuedAt()
    .setExpirationTime(expiresIn)
    .setSubject(claims.sub)
    .sign(privateKey);
}

export async function verifyAccessToken(token: string): Promise<AuthClaims> {
  try {
    const { payload } = await jwtVerify(token, publicKey);
    return payload as unknown as AuthClaims;
  } catch {
    throw new UnauthorizedError("Invalid or expired token");
  }
}
