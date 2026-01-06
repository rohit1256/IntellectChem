/**
 * Enum.ts
 * This component is used to define common variables that will be utilized throughout the project.
 */

// Enums for Table Type
export enum eTableType {
  ROW = 1,
  COLUMN = 2,
}

// Constants for Input Lengths
export const INPUT_LENGTH = {
  PASSWORD_LENGTH: 20,
  EMAIL_LENGTH: 40,
  BASIC_LENGTH: 30,
  DISPLAY_LENGTH: 15,
  ADDRESS_LENGTH: 80,
  PINCODE_LENGTH: 10,
};
// Enums for Result Codes
export enum eResultCode {
  SUCCESS = 0,
  DB_ERROR = 1,
  NO_DATA_FOUND = 2,
  AUTHENTICATION_FAILED = 3,
  UNAUTHORIZED = 4,
  UNKNOWN = 5,
  INVALID_LOGIN_ID = 6,
  INVALID_PASSWORD = 7,
  SERVICE_ERROR = 8,
  INVALID_REQUEST = 9,
  NOT_FOUND = 10,
  NETWORK_ERRORSERVEERROR = 11,
  CREATED = 12,
  INTERNAL_SERVEERROR = 13,
  UNUSED = 14,
  MULTIPLE_RECORDS = 15,
  BAD_REQUEST = 16,
  R_DUPLICATE = 25,
}

// Enums for Fetch Policy
export enum eFetchPolicy {
  CACHE_FIRST = "cache-first",
  NETWORK_ONLY = "network-only",
  CACHE_ONLY = "cache-only",
  NO_CACHE = "no-cache",
  STANDBY = "standby",
  CACHE_AND_NETWORK = "cache-and-network",
}
// Enums for HTTP Status Codes
export enum eHTTPStatusCode {
  OK = 200,
  BAD_REQUEST = 400,
  INTERNAL_SERVER_ERROR = 500,
}

// Enums for Login Modes
export enum eLoginMode {
  PASSWORD = 1,
  OTP = 2,
}
// Enums for User Types
export enum eUserTypeId {
  ADMIN = "ADMIN",
}

// Enums for File Types
export enum eFileType {
  JPEG = ".jpeg",
  PNG = ".png",
  PDF = ".pdf",
  JPG = ".jpg",
}
// Enums for Content Types
export enum eContentType {
  IMAGE = "image/jpeg",
  PDF = "application/pdf",
  OCTETSTREAM = "application/octet-stream",
}
// Enums for Privileges
export enum ePrivileges {
  VIEW_DASHBOARD = "VIEW_DASHBOARD",
  ADD_EMPLOYEE = "ADD_EMPLOYEE",
  EDIT_EMPLOYEE = "EDIT_EMPLOYEE",
  DELETE_EMPLOYEE = "DELETE_EMPLOYEE",
  VIEW_EMPLOYEES = "VIEW_EMPLOYEES",
  ADD_ROLE = "ADD_ROLE",
  EDIT_ROLE = "EDIT_ROLE",
  VIEW_ROLES = "VIEW_ROLES",
  DELETE_ROLE = "DELETE_ROLE",
  ADD_DEPARTMENT = "ADD_DEPARTMENT",
  EDIT_DEPARTMENT = "EDIT_DEPARTMENT",
  VIEW_DEPARTMENTS = "VIEW_DEPARTMENTS",
  DELETE_DEPARTMENT = "DELETE_DEPARTMENT",
  ADD_DESIGNATION = "ADD_DESIGNATION",
  EDIT_DESIGNATION = "EDIT_DESIGNATION",
  VIEW_DESIGNATIONS = "VIEW_DESIGNATIONS",
  DELETE_DESIGNATION = "DELETE_DESIGNATION",
  ADD_UNIT = "ADD_UNIT",
  EDIT_UNIT = "EDIT_UNIT",
  VIEW_UNITS = "VIEW_UNITS",
  DELETE_UNIT = "DELETE_UNIT",
  ADD_USER_ACCESS = "ADD_USER_ACCESS",
  EDIT_USER_ACCESS = "EDIT_USER_ACCESS",
  VIEW_USER_ACCESS = "VIEW_USER_ACCESS",
  DELETE_USER_ACCESS = "DELETE_USER_ACCESS",
  ADD_MODULE_ACCESS = "ADD_MODULE_ACCESS",
  EDIT_MODULE_ACCESS = "EDIT_MODULE_ACCESS",
  VIEW_MODULE_ACCESS = "VIEW_MODULE_ACCESS",
  DELETE_MODULE_ACCESS = "DELETE_MODULE_ACCESS",
}

export enum eLANGUAGE {
  ENGLISH = "en",
  FRENCH = "fr",
  HINDI = "hi",
}

export enum eUNIQUE_PORTAL_ID {
  AUTH_HUB = 1,
  GATE_MANAGEMENT = 2,
  SUPPLIER_MANAGEMENT = 3,
  IT_TICKET_MANAGEMENT = 4,
}

// SAYRIGHT PORTAL

export enum eTONE_PREFERENCE {
  FORMAL = 1,
  FRIENDLY = 2,
  PERSUASIVE = 3,
  TECHNICAL = 4,
  CASUAL = 5,
}

export enum eFeedbackType {
  DEFAULT = 0,
  GOOD = 1,
  BAD = 2,
}

export enum ePROPOSAL_STYLE {
  SHORT = 1,
  DETAILED = 2,
  STORYTELLING = 3,
}

export enum eRESPONSE_LENGTH {
  SHORT = 1,
  MEDIUM = 2,
  LONG = 3,
}

export enum eGENDER {
  MALE = 1,
  FEMALE = 2,
  PREFER_NOT_TO_SAY = 3,
}

export enum eAVAILABILITY {
  FULL_TIME = 1,
  PART_TIME = 2,
  CONTRACT = 3,
  AS_NEEDED = 4,
}

export enum eSKILL_LEVEL {
  BEGINNER = 1,
  INTERMEDIATE = 2,
  EXPERT = 3,
}

export enum eREQUEST_SOURCE{
  WEB_PORTAL = 1,
  CHROME_EXTENSION = 2
}

export enum eActionType {
  summarize = 1,
  rephrase = 2,
  explain = 3,
  ask_page = 4,
  extract = 5,
  // repurpose = 6,
  rewrite = 7,
  reply = 8,
  chat = 9,
  resume_analyzer = 10,
  youtube_analyzer = 11,
  real_time_analyzer = 12,
}

export enum eUserRole{
  ADMIN = 1,
  USER = 2
}

export enum eActiveStatus{
  ACTIVE = 0,
  INACTIVE = 1
}