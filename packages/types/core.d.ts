/** @noSelfInFile */
declare const secretBrand: unique symbol;
/** Combat value hidden from addons: display it, never compare or do math on it. */
type Secret<T> = { readonly [secretBrand]: T };
type MaybeSecret<T> = T | Secret<T>;
type AnyFn = (this: void, ...args: any[]) => any;

type FramePoint = "TOPLEFT" | "TOP" | "TOPRIGHT" | "LEFT" | "CENTER" | "RIGHT" | "BOTTOMLEFT" | "BOTTOM" | "BOTTOMRIGHT";
type FrameStrata = "PARENT" | "BACKGROUND" | "LOW" | "MEDIUM" | "HIGH" | "DIALOG" | "FULLSCREEN" | "FULLSCREEN_DIALOG" | "TOOLTIP";
type DrawLayer = "BACKGROUND" | "BORDER" | "ARTWORK" | "OVERLAY" | "HIGHLIGHT";
type JustifyHorizontal = "LEFT" | "CENTER" | "RIGHT";
type JustifyVertical = "TOP" | "MIDDLE" | "BOTTOM";
type BlendMode = "DISABLE" | "BLEND" | "ALPHAKEY" | "ADD" | "MOD";
type Orientation = "HORIZONTAL" | "VERTICAL";

interface FrameTypes {
  Frame: Frame;
  Button: Button;
  CheckButton: CheckButton;
  StatusBar: StatusBar;
  EditBox: EditBox;
  Slider: Slider;
  ScrollFrame: ScrollFrame;
  Cooldown: Cooldown;
  GameTooltip: GameTooltip;
  MessageFrame: MessageFrame;
  Model: Model;
  ColorSelect: ColorSelect;
  SimpleHTML: SimpleHTML;
}

declare function issecretvalue<T>(value: MaybeSecret<T>): value is Secret<T>;
declare function issecrettable(value: unknown): boolean;
declare function canaccessvalue(value: unknown): boolean;
declare function canaccesstable(value: unknown): boolean;
declare function hasanysecretvalues(...values: unknown[]): boolean;
declare function print(...args: unknown[]): void;
declare function CreateFrame<K extends keyof FrameTypes>(frameType: K, name?: string, parent?: Frame, template?: FrameTemplate | (string & {}), id?: number): FrameTypes[K];
declare function InCombatLockdown(): boolean;
declare function hooksecurefunc(name: string, hook: AnyFn): void;
declare function hooksecurefunc(table: object, name: string, hook: AnyFn): void;

declare const UIParent: Frame;
declare const ITEM_QUALITY_COLORS: LuaTable<number, { r: number; g: number; b: number; hex: string }> | undefined;
declare const SlashCmdList: Record<string, (this: void, msg: string, editBox: unknown) => void>;
declare const _G: Record<string, any>;
/** Set by the build prologue from the addon file's `...` varargs. */
declare const ADDON_NAME: string;
declare const ADDON_NS: Record<string, any>;
