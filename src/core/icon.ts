export type LineAwesomeIconClassName = string;

// Icon class names starting with this prefix are built-in SVG icons instead of Line Awesome icons,
// their svg content is stored in '@/consts/svg_icon_data.ts' and loaded on demand.
export const SVG_ICON_CLASS_NAME_PREFIX = 'ebk-svg-';

export type AccountIconItemType = 'account' | 'user-custom';
export type CategoryIconItemType = 'category' | 'user-custom';
export type CommonIconItemType = AccountIconItemType | CategoryIconItemType | 'fixed';

export enum IconType {
    System = 0,
    UserCustom = 1
}

export interface SystemIconInfo extends Record<string, unknown> {
    readonly icon: LineAwesomeIconClassName;
}

export interface SystemIconInfoWithId extends SystemIconInfo {
    readonly id: string;
    readonly icon: LineAwesomeIconClassName;
}

export interface UserCustomIconInfo extends Record<string, unknown> {
    readonly id: string;
}
