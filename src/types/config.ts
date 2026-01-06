// config.ts file will have all the configuration or app level types

/**
 * User Information
 */

export type TRole = {
  id: number;
  name: string;
  roleUniqueId?: string;
  description?: string;
  rolePrivileges?: Array<TPrivilege>;
};

export type TUserModuleRole = {
  id: number;
  userId: number;
  moduleId: number;
  roleId: number;
  createdOn: string;
  createdBy: number;
  updatedOn: string | null;
  updatedBy: number | null;
  isDeleted: number;
  deletedOn: string | null;
  deletedBy: number | null;
  role: TRole;
};

export type TUserRole = {
  role: TRole;
  roleId: number;
  id: number;
};

export type TUser = {
  id: number;
  userType: number;
  emailId: string;
  userRoles: TUserRole[];
  behaviourId: boolean;
  name?: string,
  gender?: number,
  title?: string,
  mobileNo?: string,
  role?: number,
  total_cost?: number,
  total_tokens?: number,
  total_chat_sessions?: number,
};

export type TMenuItem = {
  id: number;
  name: string;
  dispName: string;
  parentId: number;
  parentUniqueId: string;
  entityUrl: string;
  isActive: number;
  enableForOthers?: number;
  icon: React.ReactNode | string; // Changed from iconName: IconProp to icon: React.ReactNode
  displayOrder: number;
  privileges?: TPrivilege[];
  menuUniqueId: string;
  orgId: number;
  requestDateTime: string;
  requestSource: number;
  isDeleted: number;
  children?: TMenuItem[];
};

/**

/**
 * TSignUp Information
 */
export type TSignUp = {
  emailId: string;
  password: string;
  confirmpassword: string;
  otp: string;
  mobileNo: string;
};

/**
 * TUserForm Information
 */
export type TUserForm = {
  id?: number;
  userId?: number;
  name?: string;
  displayName?: string;
  designation?: string;
  address?: string;
  pinCode?: string;
  mobileNo?: string;
  emailId?: string;
  statusMessage?: string;
  profilePicture?: string;
  workspaceName?: string;
  workspaceDisplayName?: string;
};

/**
 * TUserForm Information
 */
export type TLoginForm = {
  emailId: string;
  password: string;
};

/**
 * TForotPassword Information
 */
export type TForotPassword = {
  emailId: string;
};

/**
 * Preference Information
 */
export type TPreference = {
  id: number;
  roleid: number;
  preference: string;
  access: number;
};

/**
 * TResetpassword form fields
 * TResetpassword Props
 */
export type TResetpassword = {
  emailString: string;
  password: string;
  confirmpassword: string;
};

/**
 * Menu
 */
export type TMenu = {
  id: string | number;
  icon: string;
  iconComponent?: File;
  name: string;
  children?: Array<TMenu>;
  className?: string;
  level?: number;
  href?: string;
  preference?: string;
  open?: boolean;
};

/**
 * MenuConfig Information
 */

// type of CheckPrevilege
export type TPrivilege = {
  id: number;
  menuid: number;
  privilegeId: number;
  privilegeName: string;
  roleId: number;
  privilegeUniqueId: string;
};

/**
 * Screen diemension
 */
export type TScreen = {
  width: number;
  height: number;
};

export type TConfigParam = {
  id: number;
  name: string;
  description: string;
  groupId: number | null;
  groupName: string;
  groupUniqueId: string;
  createdOn?: string | Date;
  organizationId?: 0;
  paramUniqueId: string;
};

// type of ConfigGroupListModel
export type TConfigGroup = {
  id: number;
  name: string;
  description: string;
  groupUniqueId: string;
};

// Response Model Type

export type TResponseModel = {
  filterModel?: TFilterModel;
  additional_data?: {
    total_rows: number;
    page: number;
    per_page: number;
  };
  dataResponse: TDataResponse;
  data: any;
};

export type TFilterModel = {
  id?: number;
  totalRows: number;
  pageSize: number;
  currentPage: number;
  searchText: string;
  filterRowsCount: number;
  orderType: string;
  orderBy?: string;
  fromDate?: Date | string | null;
  toDate?: Date | string | null;
};

export type TDataResponse = {
  returnCode: number;
  responseDateTime: string;
  description: string;
};

export type TOptionType = {
  label: string;
  value: string | number;
};

export type TContext = {
  onUpdate?: (detail?: TContext) => void;
  userName?: string;
  email?: string;
  orgid?: string;
  isUserLogged?: boolean;
  privilegeList?: Array<TPrivilege>;
  isTempPassword?: boolean;
  defLanguageUniqueId?: string;
  user?: TUser;
  menuHierarchy?: TMenuItem[];
  userHasPrivilege?: (privilege: string) => boolean;
  isBehaviourFormFilled?: boolean
};

export type TDropdownOptions = {
  value: string | number | null;
  label: string;
  data?: any;
};

