interface AbbreviateConfig {
  GetAbbreviateNumberData(): WoW.NumberAbbreviationBreakpoint[];
  SetAbbreviateNumberData(data: WoW.NumberAbbreviationBreakpoint[]): void;
}
interface AbbreviatedNumberFormatter {
  /** Adds a new breakpoint to the formatter. */
  AddBreakpoint(breakpoint: WoW.NumberAbbreviationBreakpoint): void;
  /** Removes all configured breakpoints from the formatter. */
  ClearBreakpoints(): void;
  /** Returns a new copy of this formatter. */
  Copy(): AbbreviatedNumberFormatter;
  /** Returns a list of all configured breakpoints on this formatter. */
  GetBreakpoints(): WoW.NumberAbbreviationBreakpoint[];
  /** Removes all configured breakpoints from the formatter and replaces them with appropriate defaults for the client locale. */
  ResetBreakpoints(): void;
  /** Replaces all breakpoints on the formatter. */
  SetBreakpoints(breakpoints: WoW.NumberAbbreviationBreakpoint[]): void;
}
interface Alpha extends Animation {
  /** Secret: SecretReturnsForAspect. */
  GetFromAlpha(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetToAlpha(): MaybeSecret<number>;
  SetFromAlpha(normalizedAlpha: number): void;
  SetToAlpha(normalizedAlpha: number): void;
}
interface AnimRadialProgress {
  GetFromPercent(): number;
  GetToPercent(): number;
  SetFromPercent(percent: number): void;
  SetToPercent(percent: number): void;
}
interface AnimScaleLine {
}
interface AnimTranslationLine {
}
interface AnimatableObject extends Object {
  CreateAnimationGroup(name?: string, templateName?: string): any;
  GetAnimationGroups(): any;
  StopAnimating(): void;
}
interface Animation extends Object {
  GetDuration(): number;
  GetElapsed(): number;
  GetEndDelay(): number;
  GetOrder(): number;
  GetProgress(): number;
  GetRegionParent(): any;
  GetScript(scriptTypeName: string, bindingType?: Enum.ScriptBindingType): AnyFn;
  GetSmoothProgress(): number;
  GetSmoothing(): any;
  GetStartDelay(): number;
  GetTarget(): any;
  /** Secret: SecretReturnsForAspect. */
  HasScript(scriptName: string): MaybeSecret<boolean>;
  HookScript(scriptTypeName: string, script: AnyFn, bindingType?: Enum.ScriptBindingType): boolean;
  IsDelaying(): boolean;
  IsDone(): boolean;
  IsPaused(): boolean;
  IsPlaying(): boolean;
  IsStopped(): boolean;
  Pause(): void;
  Play(): void;
  Restart(): void;
  SetChildKey(childKey: string): boolean;
  SetDuration(durationSec: number, recomputeGroupDuration?: boolean): void;
  SetEndDelay(delaySec: number, recomputeGroupDuration?: boolean): void;
  SetOrder(newOrder: number): void;
  SetParent(parent: any, order?: number): void;
  SetPlaying(play: boolean): void;
  SetScript(scriptTypeName: string, script?: AnyFn): void;
  SetSmoothProgress(durationSec: number): void;
  SetSmoothing(weights: any): void;
  SetStartDelay(delaySec: number, recomputeGroupDuration?: boolean): void;
  SetTarget(target: any): boolean;
  SetTargetKey(key: string): boolean;
  SetTargetName(name: string): boolean;
  SetTargetParent(): boolean;
  Stop(): void;
}
interface AnimationGroup extends Object {
  CreateAnimation(animationType?: string, name?: string, templateName?: string): any;
  Finish(): void;
  GetAnimationSpeedMultiplier(): number;
  GetAnimations(): any;
  GetDuration(): number;
  GetElapsed(): number;
  GetLoopState(): string;
  GetLooping(): any;
  GetProgress(): number;
  GetScript(scriptTypeName: string, bindingType?: Enum.ScriptBindingType): AnyFn;
  /** Secret: SecretReturnsForAspect. */
  HasScript(scriptName: string): MaybeSecret<boolean>;
  HookScript(scriptTypeName: string, script: AnyFn, bindingType?: Enum.ScriptBindingType): boolean;
  IsDone(): boolean;
  IsPaused(): boolean;
  IsPendingFinish(): boolean;
  IsPlaying(): boolean;
  IsReverse(): boolean;
  IsSetToFinalAlpha(): boolean;
  Pause(): void;
  Play(reverse?: boolean, offset?: number): void;
  RemoveAnimations(): void;
  Restart(reverse?: boolean, offset?: number): void;
  SetAnimationSpeedMultiplier(animationSpeedMultiplier: number): void;
  SetLooping(loopType: any): void;
  SetPlaying(play: boolean): void;
  SetScript(scriptTypeName: string, script?: AnyFn): void;
  SetToFinalAlpha(setToFinalAlpha: boolean): void;
  Stop(): void;
}
interface ArchaeologyDigSiteFrame {
}
interface Blob {
  DrawAll(): void;
  DrawBlob(questID: number, draw?: boolean): void;
  DrawNone(): void;
  EnableMerging(enable?: boolean): void;
  EnableSmoothing(enable?: boolean): void;
  GetMapID(): number;
  SetBorderAlpha(alpha: number): void;
  SetBorderScalar(scalar: number): void;
  SetBorderTexture(asset: string): void;
  SetFillAlpha(alpha: number): void;
  SetFillTexture(asset: string): void;
  SetMapID(uiMapID: number): void;
  SetMergeThreshold(threshold: number): void;
  SetNumSplinePoints(numSplinePoints: number): void;
}
interface Browser {
  ClearFocus(): void;
  CopyExternalLink(): void;
  DeleteCookies(): void;
  NavigateBack(): void;
  NavigateForward(): void;
  NavigateHome(urlType: string): void;
  NavigateReload(): void;
  NavigateStop(): void;
  OpenExternalLink(): void;
  OpenTicket(index: number): void;
  SetFocus(): void;
  SetZoom(zoom: number): void;
}
interface Button extends Frame {
  ClearDisabledTexture(): void;
  ClearHighlightTexture(): void;
  ClearNormalTexture(): void;
  ClearPushedTexture(): void;
  Click(button?: string, isDown?: boolean): void;
  Disable(): void;
  Enable(): void;
  /** Secret: SecretReturnsForAspect. */
  GetButtonState(): any;
  GetDisabledFontObject(): Font;
  GetDisabledTexture(): Texture;
  GetFontString(): FontString;
  GetHighlightFontObject(): Font;
  GetHighlightTexture(): Texture;
  GetMotionScriptsWhileDisabled(): boolean;
  GetNormalFontObject(): Font;
  GetNormalTexture(): Texture;
  GetPushedTextOffset(): LuaMultiReturn<[number, number]>;
  GetPushedTexture(): Texture;
  /** Secret: SecretReturnsForAspect. */
  GetText(): MaybeSecret<string>;
  GetTextHeight(): number;
  GetTextWidth(): number;
  /** Secret: SecretReturnsForAspect. */
  IsEnabled(): MaybeSecret<boolean>;
  RegisterForClicks(...rest: any[]): void;
  RegisterForMouse(...rest: any[]): void;
  SetButtonState(buttonState: any, lock?: boolean): void;
  SetDisabledAtlas(atlas: string): void;
  SetDisabledFontObject(font: Font): void;
  SetDisabledTexture(asset: string | number): void;
  SetEnabled(enabled?: boolean): void;
  SetFontString(fontString: FontString): void;
  SetFormattedText(text: string): void;
  SetHighlightAtlas(atlas: string, blendMode?: BlendMode): void;
  SetHighlightFontObject(font: Font): void;
  SetHighlightTexture(asset: string | number, blendMode?: BlendMode): void;
  SetMotionScriptsWhileDisabled(motionScriptsWhileDisabled: boolean): void;
  SetNormalAtlas(atlas: string): void;
  SetNormalFontObject(font: Font): void;
  SetNormalTexture(asset: string | number): void;
  SetPushedAtlas(atlas: string): void;
  SetPushedTextOffset(offsetX: number, offsetY: number): void;
  SetPushedTexture(asset: string | number): void;
  SetText(text?: string): void;
}
interface CharacterModelBase {
  ApplySpellVisualKit(spellVisualKitID: number, oneShot?: boolean): void;
  CanSetUnit(unit: string): void;
  FreezeAnimation(anim: any, variation: number, frame: number): void;
  GetDisplayInfo(): number;
  GetDoBlend(): boolean;
  GetKeepModelOnHide(): boolean;
  HasAnimation(anim: any): boolean;
  PlayAnimKit(animKit: number, loop?: boolean): void;
  RefreshCamera(): void;
  RefreshUnit(): void;
  SetAnimation(anim: any, variation?: number): void;
  SetBarberShopAlternateForm(): void;
  SetCamDistanceScale(scale: number): void;
  SetCreature(creatureID: number, displayID?: number): void;
  SetDisplayInfo(displayID: number, mountDisplayID?: number): void;
  SetDoBlend(doBlend?: boolean): void;
  SetItem(itemID: number, appearanceModID?: number, itemVisualID?: number): void;
  SetItemAppearance(itemAppearanceID: number, itemVisualID?: number, itemSubclass?: Enum.ItemWeaponSubclass): void;
  SetKeepModelOnHide(keepModelOnHide: boolean): void;
  SetPortraitZoom(zoom: number): void;
  SetRotation(radians: number, animate?: boolean): void;
  SetUnit(unit: string, blend?: boolean, useNativeForm?: boolean): boolean;
  StopAnimKit(): void;
  ZeroCachedCenterXY(): void;
}
interface CheckButton extends Button {
  GetChecked(): boolean;
  GetCheckedTexture(): Texture;
  GetDisabledCheckedTexture(): Texture;
  SetChecked(checked?: boolean): void;
  SetCheckedTexture(asset: string | number): void;
  SetDisabledCheckedTexture(asset: string | number): void;
}
interface CinematicModel {
  EquipItem(itemID: number): void;
  InitializeCamera(scaleFactor?: number): void;
  InitializePanCamera(scaleFactor?: number): void;
  RefreshCamera(): void;
  SetAnimOffset(offset: number): void;
  SetCameraPosition(positionX: number, positionY: number, positionZ: number): void;
  SetCameraTarget(positionX: number, positionY: number, positionZ: number): void;
  SetCreatureData(creatureID: number): void;
  SetFacingLeft(isFacingLeft?: boolean): void;
  SetFadeTimes(fadeInSeconds: number, fadeOutSeconds: number): void;
  SetHeightFactor(factor: number): void;
  SetJumpInfo(jumpLength: number, jumpHeight: number): void;
  SetPanDistance(scale: number): void;
  SetSpellVisualKit(visualKitID: number): void;
  SetTargetDistance(scale: number): void;
  StartPan(panType: number, durationSeconds: number, doFade?: boolean, visKitID?: number, startPositionScale?: number, speedMultiplier?: number): void;
  StopPan(): void;
  UnequipItems(): void;
}
interface ColorSelect extends Frame {
  ClearColorWheelTexture(): void;
  GetColorAlpha(): number;
  GetColorAlphaTexture(): Texture;
  GetColorAlphaThumbTexture(): Texture;
  GetColorHSV(): LuaMultiReturn<[number, number, number]>;
  GetColorRGB(): LuaMultiReturn<[number, number, number]>;
  GetColorValueTexture(): Texture;
  GetColorValueThumbTexture(): Texture;
  GetColorWheelTexture(): Texture;
  GetColorWheelThumbTexture(): Texture;
  SetColorAlpha(alpha: number): void;
  SetColorAlphaTexture(texture: Texture): void;
  SetColorAlphaThumbTexture(texture: string | number): void;
  SetColorHSV(hsvX: number, hsvY: number, hsvZ: number): void;
  SetColorRGB(rgbR: number, rgbG: number, rgbB: number): void;
  SetColorValueTexture(texture: Texture): void;
  SetColorValueThumbTexture(texture: string | number): void;
  SetColorWheelTexture(texture: Texture): void;
  SetColorWheelThumbTexture(texture: string | number): void;
}
interface ControlPoint extends Object {
  GetOffset(): LuaMultiReturn<[number, number]>;
  GetOrder(): number;
  SetOffset(offsetX: number, offsetY: number): void;
  SetOrder(order: number): void;
  SetParent(parent: any, order?: number): void;
}
interface Cooldown extends Frame {
  Clear(): void;
  /** The returned duration unit is milliseconds, unaffected by modRate. Secret: SecretReturnsForAspect. */
  GetCooldownDisplayDuration(): MaybeSecret<number>;
  /** The returned duration unit is milliseconds and is multiplied by the modRate. Secret: SecretReturnsForAspect. */
  GetCooldownDuration(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetCooldownTimes(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
  /** Returns the threshold below which cooldown numbers are displayed as an abbreviated form without a unit suffix (eg. '1:31'). */
  GetCountdownAbbrevThreshold(): number;
  GetCountdownFontString(): FontString;
  GetCountdownFormatter(): NumericFormatter | undefined;
  /** Returns the threshold below which cooldown numbers are displayed as a decimal value with one place for milliseconds (eg. '8.7'). */
  GetCountdownMillisecondsThreshold(): number;
  /** Secret: SecretReturnsForAspect. */
  GetDrawBling(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  GetDrawEdge(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  GetDrawSwipe(): MaybeSecret<boolean>;
  GetEdgeScale(): number;
  GetHideCountdownNumbers(): boolean;
  GetMinimumCountdownDuration(): any;
  GetReverse(): boolean;
  GetRotation(): number;
  GetUseAuraDisplayTime(): boolean;
  IsPaused(): boolean;
  Pause(): void;
  Resume(): void;
  SetBlingTexture(texture: string, colorR: number, colorG: number, colorB: number, colorA: number): void;
  SetCooldown(start: number, duration: number, modRate?: number): void;
  SetCooldownDuration(duration: number, modRate?: number): void;
  SetCooldownFromDurationObject(duration: LuaDurationObject, clearIfZero?: boolean): void;
  SetCooldownFromExpirationTime(expirationTime: number, duration: number, modRate?: number): void;
  SetCooldownUNIX(start: number, duration: number, modRate?: number): void;
  /** Sets the threshold below which cooldown numbers are displayed as an abbreviated form without a unit suffix (eg. '1:31'). */
  SetCountdownAbbrevThreshold(seconds: number): void;
  SetCountdownFont(fontName: string): void;
  SetCountdownFormatter(formatter?: NumericFormatter): void;
  /** Sets the threshold below which cooldown numbers are displayed as a decimal value with one place for milliseconds (eg. '8.7'). */
  SetCountdownMillisecondsThreshold(seconds: number): void;
  SetDrawBling(drawBling?: MaybeSecret<boolean>): void;
  SetDrawEdge(drawEdge?: MaybeSecret<boolean>): void;
  SetDrawSwipe(drawSwipe?: MaybeSecret<boolean>): void;
  SetEdgeColor(colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, a?: MaybeSecret<number>): void;
  SetEdgeScale(scale: number): void;
  SetEdgeTexture(texture: string, colorR: number, colorG: number, colorB: number, colorA: number): void;
  SetHideCountdownNumbers(hideNumbers?: boolean): void;
  /** Controls the minimum duration above which countdown text will be shown. This is applied based upon the total duration of the cooldown, not the remaining duration as it ticks down. */
  SetMinimumCountdownDuration(milliseconds: any): void;
  SetPaused(paused: boolean): void;
  SetReverse(reverse?: boolean): void;
  SetRotation(rotationRadians: number): void;
  SetSwipeColor(colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, a?: MaybeSecret<number>): void;
  SetSwipeTexture(texture: string | undefined, colorR: number, colorG: number, colorB: number, colorA: number): void;
  SetTexCoordRange(low: any, high: any): void;
  /** Aura durations are displayed slightly differently than cooldown durations. Setting this to true will adjust the display logic to stay in sync with aura timers. */
  SetUseAuraDisplayTime(useAuraDisplayTime?: boolean): void;
  SetUseCircularEdge(useCircularEdge?: boolean): void;
}
interface DressUpModel {
  Dress(): void;
  GetAutoDress(): boolean;
  GetItemTransmogInfo(inventorySlot: number): any | undefined;
  GetItemTransmogInfoList(): any[];
  GetObeyHideInTransmogFlag(): boolean;
  GetSheathed(): boolean;
  GetUseTransmogChoices(): boolean;
  GetUseTransmogSkin(): boolean;
  IsGeoReady(): boolean;
  IsSlotAllowed(slot: number): boolean;
  IsSlotVisible(slot: number): boolean;
  SetAutoDress(enabled?: boolean): void;
  SetItemTransmogInfo(itemTransmogInfo: any, inventorySlot?: number, ignoreChildItems?: boolean): Enum.ItemTryOnReason;
  SetObeyHideInTransmogFlag(enabled?: boolean): void;
  SetSheathed(sheathed?: boolean, hideWeapons?: boolean): void;
  SetUseTransmogChoices(enabled?: boolean): void;
  SetUseTransmogSkin(enabled?: boolean): void;
  TryOn(linkOrItemModifiedAppearanceID: any, handSlotName?: string, spellEnchantID?: number): Enum.ItemTryOnReason | undefined;
  Undress(): void;
  UndressSlot(inventorySlot: number): void;
}
interface DurationTextBindingObject {
  /** Copies another duration text binding and assigns it to this one. */
  Assign(other: any): void;
  /** Returns true if this binding has enough configuration to produce formatted text. */
  CanFormatText(): boolean;
  /** Returns true if this binding has enough configuration to update its font string with formatted text. */
  CanUpdateFontString(): boolean;
  /** Clears the text color curve used by this binding. */
  ClearTextColorCurve(): void;
  /** Returns a copy of this duration text binding. */
  Copy(): any;
  /** Disables automatic updates for this duration text binding. */
  Disable(): void;
  /** Enables automatic updates for this duration text binding. */
  Enable(): void;
  /** Returns the duration object used by this duration text binding. */
  GetDuration(): LuaDurationObject | undefined;
  /** Returns the text shown when the duration has fully expired. */
  GetExpiredText(): string | undefined;
  /** Returns the font string updated by this duration text binding. */
  GetFontString(): FontString | undefined;
  /** Returns the text that would currently be assigned to the configured font string. */
  GetFormattedText(): MaybeSecret<string>;
  /** Returns the text color that would currently be assigned to the configured font string. */
  GetFormattedTextColor(): any | undefined;
  /** Returns the text color curve used by this binding. */
  GetTextColorCurve(): LuaMultiReturn<[LuaColorCurveObject | undefined, Enum.DurationTextBindingProperty | undefined]>;
  /** Returns the time modifier used when sampling duration values for this binding. */
  GetTimeModifier(): Enum.DurationTimeModifier;
  /** Returns the minimum number of seconds between automatic text updates. A value of zero updates every game tick. */
  GetUpdateInterval(): number;
  /** Returns the text shown when the duration is not configured, or represents a zero-duration time span. */
  GetZeroDurationText(): string | undefined;
  /** Returns true if the duration text binding has been configured with any secret values. */
  HasSecretValues(): boolean;
  /** Returns true if this duration text binding updates its font string automatically. */
  IsEnabled(): boolean;
  /** Configures the duration object used by this duration text binding. */
  SetDuration(duration: LuaDurationObject): void;
  /** Configures whether this duration text binding updates its font string automatically. */
  SetEnabled(enabled: boolean): void;
  /** Configures the text shown when the duration has fully expired. */
  SetExpiredText(text?: string): void;
  /** Configures the font string updated by this duration text binding. */
  SetFontString(fontString: FontString): void;
  /** Configures the text format used by this duration text binding to display the remaining duration using the supplied formatter. */
  SetFormatter(formatter: NumericFormatter): void;
  /** Configures this duration text binding to adjust fontstring text color by evaluating a duration property through a curve. */
  SetTextColorCurve(curve: LuaColorCurveObject, property: Enum.DurationTextBindingProperty): void;
  /** Configures the text format used by this duration text binding. The format string may contain '{}' placeholders, each of which is substituted by the corresponding component in the supplied array. */
  SetTextFormat(formatString: string, components: WoW.DurationTextBindingFormatComponent[]): void;
  /** Configures the time modifier used when sampling duration values for this binding. */
  SetTimeModifier(modifier: Enum.DurationTimeModifier): void;
  /** Resets this duration text binding to its default state, clearing the configured font string, duration, format, formatter, and fallback text. */
  SetToDefaults(): void;
  /** Configures the minimum number of seconds between automatic text updates. A value of zero updates every game tick. */
  SetUpdateInterval(updateInterval: number): void;
  /** Configures the text shown when the duration is not configured, or represents a zero-duration time span. */
  SetZeroDurationText(text?: string): void;
  /** Immediately updates the configured font string from the current duration state. */
  UpdateFontString(): void;
}
interface EditBox extends Frame {
  AddHistoryLine(text: string): void;
  ClearFocus(): void;
  ClearHighlightText(): void;
  ClearHistory(): void;
  Disable(): void;
  Enable(): void;
  GetAltArrowKeyMode(): boolean;
  GetBlinkSpeed(): number;
  /** Secret: SecretReturnsForAspect. */
  GetCursorPosition(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetDisplayText(): MaybeSecret<string> | undefined;
  GetFont(): LuaMultiReturn<[string, number, any]>;
  GetFontObject(): Font;
  GetHighlightColor(): LuaMultiReturn<[number, number, number, number]>;
  GetHistoryLines(): number;
  GetIndentedWordWrap(): boolean;
  GetInputLanguage(): string;
  GetJustifyH(): JustifyHorizontal;
  GetJustifyV(): JustifyVertical;
  GetMaxBytes(): number;
  GetMaxLetters(): number;
  GetNumLetters(): number | undefined;
  GetNumLines(): number;
  /** Secret: SecretReturnsForAspect. */
  GetNumber(): MaybeSecret<number> | undefined;
  GetShadowColor(): LuaMultiReturn<[number, number, number, number]>;
  GetShadowOffset(): LuaMultiReturn<[number, number]>;
  GetSpacing(): number;
  /** Secret: SecretReturnsForAspect. */
  GetText(): MaybeSecret<string>;
  GetTextColor(): LuaMultiReturn<[number, number, number, number]>;
  GetTextInsets(): LuaMultiReturn<[number, number, number, number]>;
  /** Secret: SecretReturnsForAspect. */
  GetUTF8CursorPosition(): MaybeSecret<number>;
  GetVisibleTextByteLimit(): number;
  HasFocus(): boolean;
  HasText(): boolean;
  HighlightText(start?: number, stop?: number): void;
  Insert(text: string): void;
  IsAlphabeticOnly(): boolean;
  IsAutoFocus(): boolean;
  IsCountInvisibleLetters(): boolean;
  IsEnabled(): boolean;
  IsInIMECompositionMode(): boolean;
  IsMultiLine(): boolean;
  IsNumeric(): boolean;
  IsNumericFullRange(): boolean;
  IsPassword(): boolean;
  /** Secret: SecretReturnsForAspect. */
  IsSecureText(): MaybeSecret<boolean>;
  ResetInputMode(): void;
  SetAlphabeticOnly(enabled?: boolean): void;
  SetAltArrowKeyMode(altMode?: boolean): void;
  SetAutoFocus(autoFocus?: boolean): void;
  SetBlinkSpeed(cursorBlinkSpeedSec: number): void;
  SetCountInvisibleLetters(countInvisibleLetters?: boolean): void;
  SetCursorPosition(cursorPosition: number): void;
  SetEnabled(enabled?: boolean): void;
  SetFocus(): void;
  SetFont(fontFile: string, height: number, flags: any): boolean;
  SetFontObject(font: Font): void;
  SetHighlightColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetHistoryLines(numHistoryLines: number): void;
  SetIndentedWordWrap(isIndented?: boolean): void;
  SetJustifyH(justifyH: JustifyHorizontal): void;
  SetJustifyV(justifyV: JustifyVertical): void;
  SetMaxBytes(maxBytes: number): void;
  SetMaxLetters(maxLetters: number): void;
  SetMultiLine(multiline?: boolean): void;
  SetNumber(number: number): void;
  SetNumeric(isNumeric?: boolean): void;
  SetNumericFullRange(isNumeric?: boolean): void;
  SetPassword(isPassword?: boolean): void;
  SetSecureText(isSecure?: boolean): void;
  SetSecurityDisablePaste(): void;
  SetSecurityDisableSetText(): void;
  SetShadowColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetShadowOffset(offsetX: number, offsetY: number): void;
  SetSpacing(fontHeight: number): void;
  SetText(text: string): void;
  SetTextColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetTextInsets(left: number, right: number, top: number, bottom: number): void;
  SetVisibleTextByteLimit(maxVisibleBytes: number): void;
  ToggleInputLanguage(): void;
}
interface FlipBook extends Animation {
  GetFlipBookColumns(): number;
  GetFlipBookFrameHeight(): number;
  GetFlipBookFrameWidth(): number;
  GetFlipBookFrames(): number;
  GetFlipBookRows(): number;
  SetFlipBookColumns(columns: number): void;
  SetFlipBookFrameHeight(height: number): void;
  SetFlipBookFrameWidth(width: number): void;
  SetFlipBookFrames(frames: number): void;
  SetFlipBookRows(rows: number): void;
}
interface FogOfWarFrame {
  GetFogOfWarBackgroundAtlas(): string;
  GetFogOfWarBackgroundTexture(): string | undefined;
  GetFogOfWarMaskAtlas(): string;
  GetFogOfWarMaskTexture(): string | undefined;
  GetMaskScalar(): number;
  GetUiMapID(): number;
  SetFogOfWarBackgroundAtlas(atlas: string): void;
  SetFogOfWarBackgroundTexture(asset: string, horizontalTile: boolean, verticalTile: boolean): void;
  SetFogOfWarMaskAtlas(atlas: string): void;
  SetFogOfWarMaskTexture(asset: string): void;
  SetMaskScalar(scalar: number): void;
  SetUiMapID(uiMapID: number): void;
}
interface Font extends FrameScriptObject {
  CopyFontObject(sourceFont: Font): void;
  GetAlpha(): number;
  GetFont(): LuaMultiReturn<[string, number, any]>;
  /** Return is either in uiUnits or internal height due to fixedHeight. */
  GetFontHeight(): number;
  GetFontObject(): Font;
  GetFontObjectForAlphabet(alphabet: any): Font;
  GetIndentedWordWrap(): boolean;
  GetJustifyH(): JustifyHorizontal;
  GetJustifyV(): JustifyVertical;
  GetShadowColor(): LuaMultiReturn<[number, number, number, number]>;
  GetShadowOffset(): LuaMultiReturn<[number, number]>;
  GetSpacing(): number;
  GetTextColor(): LuaMultiReturn<[number, number, number, number]>;
  SetAlpha(alpha: number): void;
  SetFont(fontFile: string, height: number, flags: any): void;
  /** Preserves all flags, does correct height conversion due to fixedHeight. */
  SetFontHeight(height: number): void;
  SetFontObject(font: Font): void;
  SetIndentedWordWrap(wordWrap: boolean): void;
  SetJustifyH(justifyH: JustifyHorizontal): void;
  SetJustifyV(justifyV: JustifyVertical): void;
  SetShadowColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetShadowOffset(offsetX: number, offsetY: number): void;
  SetSpacing(spacing: number): void;
  SetTextColor(colorR: number, colorG: number, colorB: number, a?: number): void;
}
interface FontString extends Region {
  /** Secret: SecretReturnsForAspect, SecretWhenAnchoringSecret. */
  CalculateScreenAreaFromCharacterSpan(leftIndex: number, rightIndex: number): MaybeSecret<WoW.uiBoundsRect[]> | undefined;
  CanNonSpaceWrap(): boolean;
  CanWordWrap(): boolean;
  ClearAlphaGradient(): void;
  /** Sets text to an empty string and removes the Text secret aspect. */
  ClearText(): void;
  /** Secret: SecretReturnsForAspect, SecretWhenAnchoringSecret. */
  FindCharacterIndexAtCoordinate(x: number, y: number): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<boolean> | undefined]>;
  GetAlphaGradient(): LuaMultiReturn<[number, number]>;
  GetFieldSize(): number;
  GetFont(): LuaMultiReturn<[any | undefined, number, any]>;
  GetFontHeight(calculated?: boolean): number;
  GetFontObject(): Font;
  GetIndentedWordWrap(): boolean;
  GetJustifyH(): JustifyHorizontal;
  GetJustifyV(): JustifyVertical;
  GetLineHeight(): number;
  GetMaxLines(): number;
  /** Secret: SecretWhenAnchoringSecret. */
  GetNumLines(): MaybeSecret<number>;
  GetRotation(): number;
  GetScaleAnimationMode(): Enum.FontStringScaleAnimationMode;
  GetShadowColor(): LuaMultiReturn<[number, number, number, number]>;
  GetShadowOffset(): LuaMultiReturn<[number, number]>;
  GetSmoothScaling(): boolean;
  GetSpacing(): number;
  /** Secret: SecretWhenAnchoringSecret. */
  GetStringHeight(): MaybeSecret<number>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetStringWidth(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetText(): MaybeSecret<string>;
  /** Secret: SecretReturnsForAspect. */
  GetTextColor(): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  GetTextScale(): number;
  /** Secret: SecretWhenAnchoringSecret. */
  GetUnboundedStringWidth(): MaybeSecret<number>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetUnboundedStringWidthForText(text: string): MaybeSecret<number>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetWrappedWidth(): MaybeSecret<number>;
  /** Secret: SecretWhenAnchoringSecret. */
  IsTruncated(): MaybeSecret<boolean>;
  OnColorsUpdated(): void;
  SetAlphaGradient(start: number, length: number): boolean;
  SetDesaturateEmbeddedTextures(desaturate: boolean): void;
  SetFixedColor(fixedColor: boolean): void;
  SetFont(fontFile: any, fontHeight: number, flags?: any): boolean;
  SetFontHeight(height: number): void;
  SetFontObject(font: Font): void;
  SetFormattedText(text: MaybeSecret<string>): void;
  SetIndentedWordWrap(wrap: boolean): void;
  SetJustifyH(justifyH: JustifyHorizontal): void;
  SetJustifyV(justifyV: JustifyVertical): void;
  SetMaxLines(maxLines: number): void;
  SetNonSpaceWrap(wrap: boolean): void;
  SetRotation(radians: number): void;
  SetScaleAnimationMode(scaleAnimationMode: Enum.FontStringScaleAnimationMode): void;
  SetShadowColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetShadowOffset(offsetX: number, offsetY: number): void;
  SetSmoothScaling(smoothScaling: boolean): void;
  SetSpacing(spacing: number): void;
  SetText(text?: MaybeSecret<string>): void;
  SetTextColor(colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, a?: MaybeSecret<number>): void;
  SetTextHeight(height: number): void;
  SetTextScale(textScale: number): void;
  SetTextToFit(text?: MaybeSecret<string>): void;
  SetWordWrap(wrap: boolean): void;
}
interface Frame extends Region {
  AbortDrag(): void;
  /** Adds a roleset tag to this frame without removing existing ones. */
  AddRoleset(roleset: string): void;
  /** Secret: SecretReturnsForAspect. */
  CanChangeAttribute(): MaybeSecret<boolean>;
  ClearAlphaGradient(): void;
  /** Secret: SecretReturnsForAspect. */
  ClearAttribute(attributeName: string): MaybeSecret<boolean>;
  ClearAttributes(): void;
  CreateFontString(name?: string, drawLayer?: DrawLayer, templateName?: string): FontString;
  CreateLine(name?: string, drawLayer?: DrawLayer, templateName?: string, subLevel?: number): Line;
  CreateMaskTexture(name?: string, drawLayer?: DrawLayer, templateName?: string, subLevel?: number): MaskTexture;
  CreateTexture(name?: string, drawLayer?: DrawLayer, templateName?: string, subLevel?: number): Texture;
  CreateVectorGraphics(name?: string, drawLayer?: DrawLayer, templateName?: string, subLevel?: number): VectorGraphics;
  DesaturateHierarchy(desaturation: number, excludeRoot?: boolean): void;
  DisableDrawLayer(layer: DrawLayer): void;
  DoesClipChildren(): boolean;
  /** Returns whether hyperlink events (ex. OnHyperlinkEnter, OnHyperlinkLeave, OnHyperlinkClick) are propagated to this frame's parent. */
  DoesHyperlinkPropagateToParent(): boolean;
  EnableDrawLayer(layer: DrawLayer): void;
  EnableGamePadButton(enable?: boolean): void;
  EnableGamePadStick(enable?: boolean): void;
  EnableKeyboard(enable?: boolean): void;
  /** Secret: SecretReturnsForAspect. */
  ExecuteAttribute(attributeName: string, ...rest: any[]): LuaMultiReturn<[MaybeSecret<boolean>, MaybeSecret<string> | undefined]>;
  /** Secret: SecretReturnsForAspect. */
  GetAlpha(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetAttribute(attributeName: string): MaybeSecret<string>;
  GetBoundsRect(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
  /** Secret: SecretReturnsForAspect. */
  GetChildren(): MaybeSecret<Frame>;
  GetClampRectInsets(): LuaMultiReturn<[number, number, number, number]>;
  GetDontSavePosition(): boolean;
  /** Secret: SecretReturnsForAspect. */
  GetEffectiveAlpha(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetEffectiveScale(): MaybeSecret<number>;
  GetEffectivelyFlattensRenderLayers(): boolean;
  GetFlattensRenderLayers(): boolean;
  /** Secret: SecretReturnsForAspect. */
  GetFrameLevel(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetFrameStrata(): MaybeSecret<FrameStrata>;
  /** Returns the highest framelevel of the frame and its first order children, or all children if iterateAllChildren is true. */
  GetHighestFrameLevel(iterateAllChildren?: boolean): MaybeSecret<number>;
  GetHitRectInsets(): LuaMultiReturn<[number, number, number, number]>;
  GetHyperlinksEnabled(): boolean;
  /** Secret: SecretReturnsForAspect. */
  GetID(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetNumChildren(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetNumRegions(): MaybeSecret<number>;
  /** Returns the currently configured OnUpdate script execution mode. */
  GetOnUpdateMode(): Enum.OnUpdateMode;
  GetPropagateKeyboardInput(): boolean;
  GetRaisedFrameLevel(): number;
  /** Secret: SecretReturnsForAspect. */
  GetRegions(): MaybeSecret<Region>;
  GetResizeBounds(): LuaMultiReturn<[number, number, number, number]>;
  /** Returns the roleset tags assigned to this frame. Returns a list containing 'roleless' if none are assigned. */
  GetRolesetNames(): string[];
  /** Secret: SecretReturnsForAspect. */
  GetScale(): MaybeSecret<number>;
  GetWindow(): any;
  HasAlphaGradient(): boolean;
  HasFixedFrameLevel(): boolean;
  HasFixedFrameStrata(): boolean;
  Hide(): void;
  InterceptStartDrag(delegate: Frame): boolean;
  IsClampedToScreen(): boolean;
  IsDrawLayerEnabled(layer: DrawLayer): boolean;
  IsEventRegistered(eventName: string): LuaMultiReturn<[boolean, Enum.UnitTokenType | undefined]>;
  IsFrameBuffer(): boolean;
  IsGamePadButtonEnabled(): boolean;
  IsGamePadStickEnabled(): boolean;
  IsHighlightLocked(): boolean;
  IsIgnoringChildrenForBounds(): boolean;
  IsIgnoringParentAlpha(): boolean;
  IsIgnoringParentScale(): boolean;
  IsKeyboardEnabled(): boolean;
  IsMovable(): boolean;
  IsObjectLoaded(): boolean;
  IsResizable(): boolean;
  /** Returns whether this frame is hidden because of its rolesets being filtered. */
  IsRolesetFiltered(): boolean;
  /** Secret: SecretReturnsForAspect. */
  IsShown(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsToplevel(): MaybeSecret<boolean>;
  IsUserPlaced(): boolean;
  IsUsingParentLevel(): boolean;
  /** Secret: SecretReturnsForAspect. */
  IsVisible(): MaybeSecret<boolean>;
  LockHighlight(): void;
  Lower(): void;
  Raise(): void;
  RegisterAllEvents(): void;
  RegisterEvent(eventName: string): boolean;
  RegisterEventCallback(eventName: string, cb: WoW.FrameEventCallbackType): boolean;
  RegisterForDrag(...rest: any[]): void;
  RegisterUnitEvent(eventName: string, ...rest: any[]): boolean;
  RegisterUnitEventCallback(eventName: string, cb: WoW.FrameEventCallbackType, ...rest: any[]): boolean;
  /** Removes a roleset tag from this frame. */
  RemoveRoleset(roleset: string): void;
  ResizeToBoundsRect(): void;
  RotateTextures(radians: number, x?: number, y?: number): void;
  SetAlpha(alpha: MaybeSecret<number>): void;
  SetAlphaFromBoolean(value: MaybeSecret<boolean>, alphaIfTrue?: MaybeSecret<number>, alphaIfFalse?: MaybeSecret<number>): void;
  SetAlphaGradient(index: number, gradient: any): void;
  /** Secret: SecretReturnsForAspect. */
  SetAttribute(attributeName: string, value: string): void;
  /** Secret: SecretReturnsForAspect. */
  SetAttributeNoHandler(attributeName: string, value: string): void;
  SetClampRectInsets(left: number, right: number, top: number, bottom: number): void;
  SetClampedToScreen(clampedToScreen: boolean): void;
  SetClipsChildren(clipsChildren: boolean): void;
  SetDontSavePosition(dontSave: boolean): void;
  SetDrawLayerEnabled(layer: DrawLayer, isEnabled?: boolean): void;
  SetFixedFrameLevel(isFixed: boolean): void;
  SetFixedFrameStrata(isFixed: boolean): void;
  SetFlattensRenderLayers(flatten: boolean): void;
  SetFrameLevel(frameLevel: number): void;
  SetFrameStrata(strata: FrameStrata): void;
  SetHighlightLocked(locked: boolean): void;
  SetHitRectInsets(left: number, right: number, top: number, bottom: number): void;
  /** Enables or disables propagating hyperlink events (ex. OnHyperlinkEnter, OnHyperlinkLeave, OnHyperlinkClick) to this frame's parent. */
  SetHyperlinkPropagateToParent(canPropagate: boolean): void;
  SetHyperlinksEnabled(enabled?: boolean): void;
  SetID(id: MaybeSecret<number>): void;
  SetIgnoreParentAlpha(ignore: boolean): void;
  SetIgnoreParentScale(ignore: boolean): void;
  SetIgnoringChildrenForBounds(ignore: boolean): void;
  SetIsFrameBuffer(isFrameBuffer: boolean): void;
  SetMovable(movable: boolean): void;
  /** Changes when OnUpdate scripts are executed for this object. */
  SetOnUpdateMode(onUpdateMode: Enum.OnUpdateMode): void;
  SetPropagateKeyboardInput(propagate: boolean): void;
  SetResizable(resizable: boolean): void;
  SetResizeBounds(minWidth: number, minHeight: number, maxWidth?: number, maxHeight?: number): void;
  /** Sets the roleset tags for this frame, used by the UI mode system to gate visibility. Supports comma-separated names to assign multiple rolesets. Pass nil to clear. */
  SetRolesets(rolesetsString?: string): void;
  SetScale(scale: number): void;
  SetShown(shown?: boolean): void;
  SetToplevel(topLevel: boolean): void;
  SetUserPlaced(userPlaced: boolean): void;
  SetUsingParentLevel(usingParentLevel: boolean): void;
  SetWindow(window?: any): void;
  Show(): void;
  StartMoving(alwaysStartFromMouse?: boolean): void;
  StartSizing(resizePoint?: FramePoint, alwaysStartFromMouse?: boolean): void;
  StopMovingOrSizing(): void;
  UnlockHighlight(): void;
  UnregisterAllEvents(): void;
  UnregisterEvent(eventName: string): boolean;
}
interface FrameScriptObject {
  /** Adds access restrictions to a script object, preventing it from being used in API calls when enforced. */
  AddAccessRestrictions(restrictions: Enum.ScriptObjectAccessRestriction): void;
  /** Adds forbidden aspects to a script object, restricting access to various functionalities such as script bindings. */
  AddForbiddenAspects(aspects: Enum.ForbiddenAspect): void;
  AddSecretAspect(aspect: Enum.SecretAspect): void;
  /** Returns whether the current Lua execution context has permission to access this object. Secret: SecretReturnsForAspect. */
  CanBeAccessedInContext(): MaybeSecret<boolean>;
  /** Returns the mask of all access restrictions applied to this object. Secret: SecretReturnsForAspect. */
  GetAccessRestrictions(): MaybeSecret<Enum.ScriptObjectAccessRestriction>;
  /** Returns the mask of all forbidden aspects applied to this object. Secret: SecretReturnsForAspect. */
  GetForbiddenAspects(): MaybeSecret<Enum.ForbiddenAspect>;
  /** Returns the mask of all forbidden aspects applied to this object that can propagate to others. Secret: SecretReturnsForAspect. */
  GetInheritableForbiddenAspects(path: Enum.ScriptObjectPropagationPath): MaybeSecret<Enum.ForbiddenAspect>;
  /** Secret: SecretReturnsForAspect. */
  GetName(): MaybeSecret<string>;
  GetObjectTable(): FrameScriptObject;
  /** Secret: SecretReturnsForAspect. */
  GetObjectType(): MaybeSecret<string>;
  /** Returns whether this object has any access constraints that may limit access from some Lua execution contexts. Secret: SecretReturnsForAspect. */
  HasAccessConstraints(): MaybeSecret<boolean>;
  /** Returns true if this object has any of the supplied access restrictions applied. Secret: SecretReturnsForAspect. */
  HasAnyAccessRestrictions(restrictions?: Enum.ScriptObjectAccessRestriction): MaybeSecret<boolean>;
  /** Returns true if this object has any of the supplied forbidden aspects added. Secret: SecretReturnsForAspect. */
  HasAnyForbiddenAspects(aspects?: Enum.ForbiddenAspect): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  HasAnySecretAspect(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  HasSecretAspect(aspect: Enum.SecretAspect): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  HasSecretValues(): MaybeSecret<boolean>;
  /** Returns whether this object has been explicitly marked as forbidden. Secret: SecretReturnsForAspect. */
  IsForbidden(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsObjectType(objectType: string): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsPreventingSecretValues(): MaybeSecret<boolean>;
  SetForbidden(): void;
  /** Reset all script accessible values to their default values. If possible, clears secret states. */
  SetToDefaults(): void;
}
interface GameTooltip extends Frame {
  AddFontStrings(leftFontString: FontString, rightFontString: FontString): void;
  /** Set all padding values to 0.0 and remove the Padding SecretAspect. */
  ClearPadding(): void;
  GetLeftLine(line: number): FontString;
  /** Secret: SecretReturnsForAspect. */
  GetMinimumWidth(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<boolean>]>;
  /** Secret: SecretReturnsForAspect. */
  GetPadding(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
  GetRightLine(line: number): FontString;
  SetMinimumWidth(width: number, force?: boolean): void;
  SetPadding(right: number, bottom: number, left?: number, top?: number): void;
  SetText(text: MaybeSecret<string>, colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, alpha?: MaybeSecret<number>, wrap?: MaybeSecret<boolean>): void;
}
interface HousingCatalogSearcher {
  /** Returns all catalog entries being searched (note these are NOT search results, this is the source collection of what's being searched) */
  GetAllSearchItems(): WoW.HousingCatalogEntryVariantID[];
  /** Returns the most recent search result entries */
  GetCatalogSearchResults(): WoW.HousingCatalogEntryVariantID[];
  GetEditorModeContext(): Enum.HouseEditorMode | undefined;
  GetFilterTagStatus(groupID: number, tagID: number): boolean;
  GetFilteredCategoryID(): number | undefined;
  GetFilteredSubcategoryID(): number | undefined;
  /** Returns the total number of entries being searched through */
  GetNumSearchItems(): number;
  /** Returns the total number of owned instances across all most recent search result entries */
  GetSearchCount(): number;
  GetSearchText(): string | undefined;
  GetSortType(): Enum.HousingCatalogSortType;
  IsAllowedIndoorsActive(): boolean;
  IsAllowedOutdoorsActive(): boolean;
  IsBaseVariantOnlyActive(): boolean;
  IsCollectedActive(): boolean;
  IsCustomizableOnlyActive(): boolean;
  IsFirstAcquisitionBonusOnlyActive(): boolean;
  IsSearchInProgress(): boolean;
  IsStoredOnlyActive(): boolean;
  IsUncollectedActive(): boolean;
  /** Run search with all current param values */
  RunSearch(): void;
  /** Set the toggle state of all filter tags within a specific group; If active, only entries that match Any of the tags in the group will be included in search results */
  SetAllInFilterTagGroup(groupID: number, active: boolean): void;
  /** Search parameter; If true, entries that can be placed in house interiors will be included in the search; Note many decor objects can be placed both indoors and outdoors, so having only this toggled on may still include decor that can also be placed outdoors */
  SetAllowedIndoors(isActive: boolean): void;
  /** Search parameter; If true, entries that can be placed outside in plots will be included in the search; Note many decor objects can be placed both indoors and outdoors, so having only this toggled on may still include decor that can also be placed indoors */
  SetAllowedOutdoors(isActive: boolean): void;
  /** If true, searcher automatically updates results whenever search param values are changed */
  SetAutoUpdateOnParamChanges(autoUpdateActive: boolean): void;
  /** Search parameter; If true, only the base variant of each decor entry will be included */
  SetBaseVariantOnly(isActive: boolean): void;
  /** Search parameter; If true, includes all owned entries, including those that are in storage OR placed in an owned house or plot; See IsStoredOnlyActive for a more exclusive toggle */
  SetCollected(isActive: boolean): void;
  /** Search parameter; If true, catalog entries that cannot be customized (ie dyed) will be excluded from the search */
  SetCustomizableOnly(isActive: boolean): void;
  /** Search parameter; If set, limits search results to only entries that are used/valid in the specified editor mode */
  SetEditorModeContext(editorModeContext?: Enum.HouseEditorMode): void;
  /** Set the toggle state of a single filter tag within a specific group */
  SetFilterTagStatus(groupID: number, tagID: number, active: boolean): void;
  /** Search parameter; If set, limits search results to only those within the specified category */
  SetFilteredCategoryID(categoryID?: number): void;
  /** Search parameter; If set, limits search results to only those within the specified subcategory */
  SetFilteredSubcategoryID(subcategoryID?: number): void;
  /** Search parameter; If true, excludes any entries that do not reward house xp when acquired for the first time */
  SetFirstAcquisitionBonusOnly(isActive: boolean): void;
  SetResultsUpdatedCallback(callback: WoW.HousingCatalogSearchResultsUpdatedCallback): void;
  /** Search parameter; If set, multiple text fields are checked for instances of the text, including name, category, subcategory, and data tags */
  SetSearchText(searchText?: string): void;
  SetSortType(sortType: Enum.HousingCatalogSortType): void;
  /** Search parameter; If true, only entries that you have instances of available in storage will be included; This does not include entries that you own but have all been placed in a house; See IsCollectedActive for param that includes placed entries */
  SetStoredOnly(isActive: boolean): void;
  /** Search parameter; If true, includes entries that are not owned, meaning not available in storage nor placed in any owned houses or plots */
  SetUncollected(isActive: boolean): void;
  ToggleAllowedIndoors(): void;
  ToggleAllowedOutdoors(): void;
  ToggleBaseVariantOnly(): void;
  ToggleCollected(): void;
  ToggleCustomizableOnly(): void;
  ToggleFilterTag(groupID: number, tagID: number): void;
  ToggleFirstAcquisitionBonusOnly(): void;
  ToggleStoredOnly(): void;
  ToggleUncollected(): void;
}
interface HousingFixturePointFrame {
  HasAttachedFixture(): boolean;
  IsSelected(): boolean;
  IsValid(): boolean;
  Select(): void;
  SetUpdateCallback(cb: WoW.FixturePointUpdatedCallback): void;
}
interface HousingLayoutPinFrame {
  CanMove(): Enum.HousingLayoutRestriction;
  CanRemove(): Enum.HousingLayoutRestriction;
  CanRotate(): Enum.HousingLayoutRestriction;
  Drag(isAccessible: boolean): void;
  GetDoorConnectionInfo(): WoW.DoorConnectionInfo | undefined;
  GetPinType(): Enum.HousingLayoutPinType;
  GetRoomGUID(): string;
  GetRoomName(): string | undefined;
  /** Returns true if this pin's associated room, or anything attached to it, is selected. Ex: If pin is for a door, returns true if its room, or any other doors on that room, are selected */
  IsAnyPartOfRoomSelected(): boolean;
  IsConnectedToDraggingRoom(): boolean;
  /** Will be nil if pin is not a Door */
  IsOccupiedDoor(): boolean | undefined;
  IsPartOfDraggingRoom(): boolean;
  /** Returns true if this pin's object is itself selected; See IsAnyPartOfRoomSelected for a broader Selected check */
  IsSelected(): boolean;
  IsValid(): boolean;
  IsValidForSelectedFloorplan(): boolean;
  Select(): void;
  SetUpdateCallback(cb: WoW.PinUpdatedCallback): void;
}
interface Line extends TextureBase {
  ClearAllPoints(): void;
  GetEndPoint(): LuaMultiReturn<[FramePoint, ScriptRegion, number, number]>;
  GetHitRectThickness(): number;
  GetStartPoint(): LuaMultiReturn<[FramePoint, ScriptRegion, number, number]>;
  GetThickness(): number;
  SetEndPoint(relativePoint: FramePoint, relativeTo: ScriptRegion, offsetX?: number, offsetY?: number): void;
  SetHitRectThickness(thickness: number): void;
  SetStartPoint(relativePoint: FramePoint, relativeTo: ScriptRegion, offsetX?: number, offsetY?: number): void;
  SetThickness(thickness: number): void;
}
interface LuaColorCurveObject {
  /** Adds a single point to the curve. */
  AddPoint(x: number, y: any): void;
  /** Removes all points from the curve. Evaluating an empty curve always yields a zero value. */
  ClearPoints(): void;
  /** Returns a new copy of this curve. */
  Copy(): LuaColorCurveObject;
  /** Returns a calculated color value from the configured curve points. */
  Evaluate(x: number): any;
  /** Returns an unpacked calculated color value from the configured curve points. */
  EvaluateUnpacked(x: number): LuaMultiReturn<[number, number, number, number]>;
  /** Returns the vector for an individual point index on the curve. */
  GetPoint(index: number): WoW.LuaColorCurvePoint | undefined;
  /** Returns the total number of points on the curve. */
  GetPointCount(): number;
  /** Returns the vectors for all points on the curve. */
  GetPoints(): WoW.LuaColorCurvePoint[];
  /** Removes a single point from the curve. Raises an error if the supplied point index is out of range. */
  RemovePoint(index: number): void;
  /** Replaces all points on the curve. */
  SetPoints(point: WoW.LuaColorCurvePoint[]): void;
  /** Resets all state on the curve, and clears the secret values flag. */
  SetToDefaults(): void;
}
interface LuaCurveObject {
  /** Adds a single point to the curve. */
  AddPoint(pointX: number, pointY: number): void;
  /** Removes all points from the curve. Evaluating an empty curve always yields a zero value. */
  ClearPoints(): void;
  /** Returns a new copy of this curve. */
  Copy(): LuaCurveObject;
  /** Returns a calculated 'y' value from the configured curve points. */
  Evaluate(x: number): number;
  /** Returns the vector for an individual point index on the curve. */
  GetPoint(index: number): any | undefined;
  /** Returns the total number of points on the curve. */
  GetPointCount(): number;
  /** Returns the vectors for all points on the curve. */
  GetPoints(): any[];
  /** Removes a single point from the curve. Raises an error if the supplied point index is out of range. */
  RemovePoint(index: number): void;
  /** Replaces all points on the curve. */
  SetPoints(point: any[]): void;
  /** Resets all state on the curve, and clears the secret values flag. */
  SetToDefaults(): void;
}
interface LuaCurveObjectBase {
  /** Returns the configured type of the curve. */
  GetType(): Enum.LuaCurveType;
  /** Returns true if the curve has been configured with any secret values. Curves with secret values always produce secret results when evaluated. */
  HasSecretValues(): boolean;
  /** Changes the evaluation type of the curve. */
  SetType(type: Enum.LuaCurveType): void;
}
interface LuaDurationClockObject {
  /** Returns the current time value represented by this clock. */
  GetTime(): number;
}
interface LuaDurationManualClock {
  /** Advances the clock by a specified number of seconds. */
  AdvanceTime(delta: number): void;
  /** Resets the clock to a zero time value. */
  ResetTime(): void;
  /** Rewinds the clock by a specified number of seconds. */
  RewindTime(delta: number): void;
  /** Sets the current clock timestamp to a given value. */
  SetTime(time: number): void;
}
interface LuaDurationObject {
  /** Copies another duration object and assigns it to this one. */
  Assign(other: LuaDurationObject): void;
  /** Returns a copy of this duration object. */
  Copy(): LuaDurationObject;
  /** Calculates the elapsed duration in seconds and evaluates it against a supplied curve. Secret: SecretWhenCurveSecret. */
  EvaluateElapsedDuration(curve: LuaCurveObjectBase, modifier?: Enum.DurationTimeModifier): any;
  /** Calculates the elapsed duration as a percentage value and evaluates it against a supplied curve. Secret: SecretWhenCurveSecret. */
  EvaluateElapsedPercent(curve: LuaCurveObjectBase, modifier?: Enum.DurationTimeModifier): any;
  /** Calculates the remaining duration in seconds and evaluates it against a supplied curve. Secret: SecretWhenCurveSecret. */
  EvaluateRemainingDuration(curve: LuaCurveObjectBase, modifier?: Enum.DurationTimeModifier): any;
  /** Calculates the remaining duration as a percentage value and evaluates it against a supplied curve. Secret: SecretWhenCurveSecret. */
  EvaluateRemainingPercent(curve: LuaCurveObjectBase, modifier?: Enum.DurationTimeModifier): any;
  /** Calculates the total duration in seconds and evaluates it against a supplied curve. Secret: SecretWhenCurveSecret. */
  EvaluateTotalDuration(curve: LuaCurveObjectBase, modifier?: Enum.DurationTimeModifier): any;
  /** Formats the elapsed duration of this object to a string. Secret: SecretWhenNumericFormatterSecret. */
  FormatElapsedDuration(formatter: NumericFormatter, modifier?: Enum.DurationTimeModifier): MaybeSecret<string>;
  /** Formats the remaining duration of this object to a string. Secret: SecretWhenNumericFormatterSecret. */
  FormatRemainingDuration(formatter: NumericFormatter, modifier?: Enum.DurationTimeModifier): MaybeSecret<string>;
  /** Formats the total duration of this object to a string. Secret: SecretWhenNumericFormatterSecret. */
  FormatTotalDuration(formatter: NumericFormatter, modifier?: Enum.DurationTimeModifier): MaybeSecret<string>;
  /** Returns the clock source used by this object. */
  GetClock(): any | undefined;
  /** Returns the current time of the clock source used by this object. */
  GetClockTime(): number;
  /** Calculates the elapsed duration of the stored time span. */
  GetElapsedDuration(modifier?: Enum.DurationTimeModifier): number;
  /** Calculates the elapsed duration as a percentage value. */
  GetElapsedPercent(modifier?: Enum.DurationTimeModifier): number;
  /** Calculates the end time of the stored time span. */
  GetEndTime(modifier?: Enum.DurationTimeModifier): number;
  /** Returns the divisor used to convert a duration from real time to base time. */
  GetModRate(): number;
  /** Calculates the remaining duration of the stored time span. */
  GetRemainingDuration(modifier?: Enum.DurationTimeModifier): number;
  /** Calculates the remaining duration as a percentage value. */
  GetRemainingPercent(modifier?: Enum.DurationTimeModifier): number;
  /** Calculates the start time of the stored time span. */
  GetStartTime(modifier?: Enum.DurationTimeModifier): number;
  /** Calculates the total duration of the stored time span. */
  GetTotalDuration(modifier?: Enum.DurationTimeModifier): number;
  /** Returns true once the duration has reached its end time. */
  HasExpired(modifier?: Enum.DurationTimeModifier): boolean;
  /** Returns true if the duration has been configured with any secret values. */
  HasSecretValues(): boolean;
  /** Returns true once the duration has reached its start time. */
  HasStarted(modifier?: Enum.DurationTimeModifier): boolean;
  /** Returns true while the duration is at or after its start time and before its end time. */
  IsActive(modifier?: Enum.DurationTimeModifier): boolean;
  /** Returns true if the duration object is measuring a zero duration time span. */
  IsZero(): boolean;
  /** Resets the duration object to represent a zero duration time span. */
  Reset(): void;
  /** Configures the clock source used by this object. */
  SetClock(clock?: any): void;
  /** Configures the duration object to represent an end time and a duration. */
  SetTimeFromEnd(endTime: number, duration: number, modRate?: number): void;
  /** Configures the duration object to represent a start time and a duration. */
  SetTimeFromStart(startTime: number, duration: number, modRate?: number): void;
  /** Configures the duration object to represent a fixed start and end time span. If the end time is earlier than the start time, the duration will clamp to zero. */
  SetTimeSpan(startTime: number, endTime: number): void;
  /** Resets all state on the duration, and clears the secret values flag. */
  SetToDefaults(): void;
}
interface LuaLocaleContext {
  /** Compares two UTF-8 strings using the options specified on a collator. */
  CompareStrings(left: MaybeSecret<string>, right: MaybeSecret<string>, strength: MaybeSecret<Enum.CollationStrength>): number | undefined;
  /** Opens a break iterator for locating text boundaries in the context locale. */
  FindBreaks(text: MaybeSecret<string>, breakType: MaybeSecret<Enum.BreakType>): number[] | undefined;
  /** Creates a string search iterator using a collator and returns every match position. */
  FindStringMatches(text: MaybeSecret<string>, pattern: MaybeSecret<string>, strength: MaybeSecret<Enum.CollationStrength>): number[] | undefined;
  /** Case-folds the characters in a string; case-folding is locale-independent and not context-sensitive. */
  FoldCase(text: MaybeSecret<string>): string | undefined;
  /** Formats a double as a localized currency value using the provided ISO 4217 currency code. */
  FormatCurrency(number: MaybeSecret<number>, currencyCode: MaybeSecret<string>): string | undefined;
  /** Formats Unix time as localized date text using locale date patterns, symbols, style, and optional time zone. */
  FormatDate(unixTimeSeconds: MaybeSecret<number>, style: MaybeSecret<Enum.DateTimeStyle>, timeZone: MaybeSecret<string>): string | undefined;
  /** Formats Unix time as localized date and time text using locale patterns, symbols, styles, and optional time zone. */
  FormatDateTime(unixTimeSeconds: MaybeSecret<number>, dateStyle: MaybeSecret<Enum.DateTimeStyle>, timeStyle: MaybeSecret<Enum.DateTimeStyle>, timeZone: MaybeSecret<string>): string | undefined;
  /** Formats a double with locale number formatting using locale symbols, grouping, and the selected non-currency style. */
  FormatNumber(number: MaybeSecret<number>, style: MaybeSecret<Enum.NumberStyle>): string | undefined;
  /** Formats Unix time as localized time text using locale time patterns, symbols, style, and optional time zone. */
  FormatTime(unixTimeSeconds: MaybeSecret<number>, style: MaybeSecret<Enum.DateTimeStyle>, timeZone: MaybeSecret<string>): string | undefined;
  /** Returns the display name for a currency in the context locale. */
  GetCurrencyName(currencyCode: MaybeSecret<string>, style: MaybeSecret<Enum.CurrencyNameStyle>): string | undefined;
  /** Gets a display name suitable for the specified locale. */
  GetDisplayName(displayLocale: MaybeSecret<string>): string | undefined;
  /** Gets the locale used by this locale context. */
  GetLocale(): string;
  /** Transforms a string into a collation sort key. */
  GetSortKey(text: MaybeSecret<string>, strength: MaybeSecret<Enum.CollationStrength>): string | undefined;
  /** Counts character break boundaries in UTF-8 text. */
  Length(text: MaybeSecret<string>): number | undefined;
  /** Parses an entire localized currency string into a double amount and ISO 4217 currency code. */
  ParseCurrency(text: MaybeSecret<string>): WoW.CurrencyParseResult | undefined;
  /** Parses an entire localized number string into a double using the selected non-currency number formatter. */
  ParseNumber(text: MaybeSecret<string>, style: MaybeSecret<Enum.NumberStyle>): number | undefined;
  /** Returns the keyword of the first plural rule that applies to a number. */
  SelectPlural(number: MaybeSecret<number>, pluralType: MaybeSecret<Enum.PluralType>): string | undefined;
  /** Sets the locale used by this locale context. */
  SetLocale(locale: string): boolean;
  /** Lowercases the characters in a string; casing is locale-dependent and context-sensitive. */
  ToLower(text: MaybeSecret<string>): string | undefined;
  /** Titlecases a string using titlecase positions determined by the default Unicode algorithm. */
  ToTitle(text: MaybeSecret<string>): string | undefined;
  /** Uppercases the characters in a string; casing is locale-dependent and context-sensitive. */
  ToUpper(text: MaybeSecret<string>): string | undefined;
  /** Applies a locale transform to the context locale and returns the transformed locale string. */
  TransformLocale(transform: MaybeSecret<Enum.LocaleTransform>): string | undefined;
}
interface MapScene {
  GetMaxCharacterSlotCount(): number;
  GetModelDrawLayer(): LuaMultiReturn<[DrawLayer, number]>;
  GetViewInsets(): LuaMultiReturn<[number, number, number, number]>;
  SetModelDrawLayer(layer: DrawLayer): void;
  SetViewInsets(left: number, right: number, top: number, bottom: number): void;
}
interface MaskTexture extends TextureBase {
}
interface MessageFrame extends Frame {
  AddMessage(text: string, colorR: number, colorG: number, colorB: number, a?: number, messageID?: number): void;
  Clear(): void;
  GetFadeDuration(): number;
  GetFadePower(): number;
  GetFading(): boolean;
  GetFont(): LuaMultiReturn<[string, number, any]>;
  GetFontObject(): Font;
  GetFontStringByID(messageID: number): FontString;
  GetIndentedWordWrap(): boolean;
  GetInsertMode(): any;
  GetJustifyH(): JustifyHorizontal;
  GetJustifyV(): JustifyVertical;
  GetShadowColor(): LuaMultiReturn<[number, number, number, number]>;
  GetShadowOffset(): LuaMultiReturn<[number, number]>;
  GetSpacing(): number;
  GetTextColor(): LuaMultiReturn<[number, number, number, number]>;
  GetTimeVisible(): number;
  HasMessageByID(messageID: number): boolean;
  ResetMessageFadeByID(messageID: number): void;
  SetFadeDuration(fadeDurationSeconds: number): void;
  SetFadePower(fadePower: number): void;
  SetFading(fading: boolean): void;
  SetFont(fontFile: string, height: number, flags: any): void;
  SetFontObject(font: Font): void;
  SetIndentedWordWrap(wordWrap: boolean): void;
  SetInsertMode(mode: any): void;
  SetJustifyH(justifyH: JustifyHorizontal): void;
  SetJustifyV(justifyV: JustifyVertical): void;
  SetShadowColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetShadowOffset(offsetX: number, offsetY: number): void;
  SetSpacing(spacing: number): void;
  SetTextColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetTimeVisible(timeVisibleSeconds: number): void;
}
interface Minimap extends Frame {
  GetPingPosition(): LuaMultiReturn<[number, number]>;
  GetZoom(): number;
  GetZoomLevels(): number;
  PingLocation(locationX: number, locationY: number): void;
  SetArchBlobInsideAlpha(alpha: number): void;
  SetArchBlobInsideTexture(asset: string | number): void;
  SetArchBlobOutsideAlpha(alpha: number): void;
  SetArchBlobOutsideTexture(asset: string | number): void;
  SetArchBlobRingAlpha(alpha: number): void;
  SetArchBlobRingScalar(scalar: number): void;
  SetArchBlobRingTexture(asset: string | number): void;
  SetIconScale(scale: number): void;
  SetMaskTexture(asset: string | number): void;
  SetQuestBlobInsideAlpha(alpha: number): void;
  SetQuestBlobInsideTexture(asset: string | number): void;
  SetQuestBlobOutsideAlpha(alpha: number): void;
  SetQuestBlobOutsideTexture(asset: string | number): void;
  SetQuestBlobRingAlpha(alpha: number): void;
  SetQuestBlobRingScalar(scalar: number): void;
  SetQuestBlobRingTexture(asset: string | number): void;
  SetTaskBlobInsideAlpha(alpha: number): void;
  SetTaskBlobInsideTexture(asset: string | number): void;
  SetTaskBlobOutsideAlpha(alpha: number): void;
  SetTaskBlobOutsideTexture(asset: string | number): void;
  SetTaskBlobRingAlpha(alpha: number): void;
  SetTaskBlobRingScalar(scalar: number): void;
  SetTaskBlobRingTexture(asset: string | number): void;
  SetUsingSoftCursor(usingSoftCursor: boolean): void;
  SetZoom(zoomFactor: number): void;
  UpdateBlips(): void;
  UpdateMouseoverAtPoint(pointX: number, pointY: number): void;
}
interface Model extends Frame {
  AdvanceTime(): void;
  ClearFog(): void;
  ClearModel(): void;
  ClearTransform(): void;
  GetCameraDistance(): number;
  GetCameraFacing(): number;
  GetCameraPosition(): LuaMultiReturn<[number, number, number]>;
  GetCameraRoll(): number;
  GetCameraTarget(): LuaMultiReturn<[number, number, number]>;
  GetDesaturation(): number;
  GetFacing(): number;
  GetFogColor(): LuaMultiReturn<[number, number, number, number]>;
  GetFogFar(): number;
  GetFogNear(): number;
  GetLight(): LuaMultiReturn<[boolean, WoW.ModelLight]>;
  GetModelAlpha(): number;
  GetModelDrawLayer(): LuaMultiReturn<[DrawLayer, number]>;
  GetModelFileID(): number;
  GetModelScale(): number;
  GetPaused(): boolean;
  GetPitch(): number;
  GetPosition(): LuaMultiReturn<[number, number, number]>;
  GetRoll(): number;
  GetShadowEffect(): number;
  GetViewInsets(): LuaMultiReturn<[number, number, number, number]>;
  GetViewTranslation(): LuaMultiReturn<[number, number]>;
  GetWorldScale(): number;
  HasAttachmentPoints(): boolean;
  HasCustomCamera(): boolean;
  IsUsingModelCenterToTransform(): boolean;
  MakeCurrentCameraCustom(): void;
  ReplaceIconTexture(asset: string): void;
  SetCamera(cameraIndex: number): void;
  SetCameraDistance(distance: number): void;
  SetCameraFacing(radians: number): void;
  SetCameraPosition(positionX: number, positionY: number, positionZ: number): void;
  SetCameraRoll(radians: number): void;
  SetCameraTarget(targetX: number, targetY: number, targetZ: number): void;
  SetCustomCamera(cameraIndex: number): void;
  SetDesaturation(strength: number): void;
  SetFacing(facing: number): void;
  SetFogColor(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetFogFar(fogFar: number): void;
  SetFogNear(fogNear: number): void;
  SetGlow(glow: number): void;
  SetGradientMask(grad0: number, grad1: number, grad2: number, grad3: number): void;
  SetLight(enabled: boolean, light: WoW.ModelLight): void;
  SetModel(asset: any, noMip?: boolean): void;
  SetModelAlpha(alpha: number): void;
  SetModelDrawLayer(layer: DrawLayer): void;
  SetModelScale(scale: number): void;
  SetParticlesEnabled(enabled: boolean): void;
  SetPaused(paused: boolean): void;
  SetPitch(pitch: number): void;
  SetPosition(positionX: number, positionY: number, positionZ: number): void;
  SetRoll(roll: number): void;
  SetSequence(sequence: number): void;
  SetSequenceTime(sequence: number, timeOffset: number): void;
  SetShadowEffect(strength: number): void;
  SetTransform(translation?: any, rotation?: any, scale?: number): void;
  SetUseGBuffer(useGBuffer: boolean): void;
  SetViewInsets(left: number, right: number, top: number, bottom: number): void;
  SetViewTranslation(x: number, y: number): void;
  TransformCameraSpaceToModelSpace(cameraPosition: any): any;
  UseModelCenterToTransform(useCenter: boolean): void;
}
interface ModelFFX {
  AddCharacterLight(index: number | undefined, light: WoW.ModelLight): void;
  AddLight(index: number | undefined, light: WoW.ModelLight): void;
  AddPetLight(index: number | undefined, light: WoW.ModelLight): void;
  ResetLights(): void;
}
interface ModelSceneFrame {
  ClearFog(): void;
  CreateActor(name: string, template: string): void;
  GetActorAtIndex(index: number): void;
  GetAllowOverlappedModels(): boolean;
  GetCameraFarClip(): number;
  /** Field of view in radians */
  GetCameraFieldOfView(): number;
  GetCameraForward(): LuaMultiReturn<[number, number, number]>;
  GetCameraNearClip(): number;
  GetCameraPosition(): LuaMultiReturn<[number, number, number]>;
  GetCameraRight(): LuaMultiReturn<[number, number, number]>;
  GetCameraUp(): LuaMultiReturn<[number, number, number]>;
  GetDrawLayer(): LuaMultiReturn<[DrawLayer, number]>;
  GetFogColor(): LuaMultiReturn<[number, number, number]>;
  GetFogFar(): number;
  GetFogNear(): number;
  GetLightAmbientColor(): LuaMultiReturn<[number, number, number]>;
  GetLightDiffuseColor(): LuaMultiReturn<[number, number, number]>;
  GetLightDirection(): LuaMultiReturn<[number, number, number]>;
  GetLightPosition(): LuaMultiReturn<[number, number, number]>;
  GetLightType(): Enum.ModelLightType | undefined;
  GetNumActors(): number;
  GetViewInsets(): any;
  GetViewTranslation(): LuaMultiReturn<[number, number]>;
  IsLightVisible(): boolean;
  Project3DPointTo2D(pointX: number, pointY: number, pointZ: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  SetAllowOverlappedModels(allowOverlappedModels: boolean): void;
  SetCameraFarClip(farClip: number): void;
  /** Field of view in radians */
  SetCameraFieldOfView(fov: number): void;
  SetCameraNearClip(nearClip: number): void;
  SetCameraOrientationByAxisVectors(forwardX: number, forwardY: number, forwardZ: number, rightX: number, rightY: number, rightZ: number, upX: number, upY: number, upZ: number): void;
  SetCameraOrientationByYawPitchRoll(yaw: number, pitch: number, roll: number): void;
  SetCameraPosition(positionX: number, positionY: number, positionZ: number): void;
  SetDesaturation(strength: number): void;
  SetDrawLayer(layer: DrawLayer): void;
  SetFogColor(colorR: number, colorG: number, colorB: number): void;
  SetFogFar(far: number): void;
  SetFogNear(near: number): void;
  SetLightAmbientColor(colorR: number, colorG: number, colorB: number): void;
  SetLightDiffuseColor(colorR: number, colorG: number, colorB: number): void;
  SetLightDirection(directionX: number, directionY: number, directionZ: number): void;
  SetLightPosition(positionX: number, positionY: number, positionZ: number): void;
  SetLightType(lightType: Enum.ModelLightType): void;
  SetLightVisible(visible?: boolean): void;
  SetPaused(paused: boolean, affectsGlobalPause?: boolean): void;
  SetViewInsets(insets: any): void;
  SetViewTranslation(translationX: number, translationY: number): void;
  TakeActor(): void;
}
interface ModelSceneFrameActor {
  AttachToMount(rider: ModelSceneFrameActor, animation: any, spellKitVisualID?: number): boolean;
  CalculateMountScale(rider: ModelSceneFrameActor): number;
  DetachFromMount(rider: ModelSceneFrameActor): boolean;
  Dress(): void;
  DressPlayerSlot(invSlot: number): void;
  GetAutoDress(): boolean;
  GetItemTransmogInfo(inventorySlots: number): any | undefined;
  GetItemTransmogInfoList(): any[];
  GetObeyHideInTransmogFlag(): boolean;
  GetPaused(): LuaMultiReturn<[boolean, boolean]>;
  GetSheathed(): boolean;
  GetUseTransmogChoices(): boolean;
  GetUseTransmogSkin(): boolean;
  IsGeoReady(): boolean;
  IsSlotAllowed(inventorySlots: number): boolean;
  IsSlotVisible(inventorySlots: number): boolean;
  ReleaseFrontEndCharacterDisplays(): boolean;
  ResetNextHandSlot(): void;
  SetAutoDress(autoDress: boolean): void;
  SetFrontEndLobbyModelFromDefaultCharacterDisplay(characterIndex: number): boolean;
  SetItemTransmogInfo(transmogInfo: any, inventorySlots?: number, ignoreChildItems?: boolean): Enum.ItemTryOnReason;
  SetModelByHyperlink(link: string): boolean;
  SetObeyHideInTransmogFlag(obey: boolean): void;
  SetPaused(paused: boolean, affectsGlobalPause?: boolean): void;
  SetSheathed(sheathed: boolean, hidden?: boolean): void;
  SetSheathedCategory(inventorySlots: number, category: Enum.TransmogOutfitSlotOptionSheatheCategory): void;
  SetUseTransmogChoices(use: boolean): void;
  SetUseTransmogSkin(use: boolean): void;
  Undress(includeWeapons?: boolean): void;
  UndressSlot(inventorySlots: number): void;
  UseUnitSheatheCategory(useCategory: boolean): void;
}
interface ModelSceneFrameActorBase {
  ClearModel(): void;
  GetActiveBoundingBox(): LuaMultiReturn<[any, any]>;
  /** Secret: SecretReturnsForAspect. */
  GetAlpha(): MaybeSecret<number>;
  GetAnimation(): any;
  GetAnimationBlendOperation(): Enum.ModelBlendOperation;
  GetAnimationVariation(): number;
  GetDesaturation(): number;
  GetMaxBoundingBox(): LuaMultiReturn<[any, any]>;
  GetModelFileID(): number;
  GetModelPath(): string;
  GetModelUnitGUID(): string;
  GetParticleOverrideScale(): number | undefined;
  GetPitch(): number;
  GetPosition(): LuaMultiReturn<[number, number, number]>;
  GetRoll(): number;
  GetScale(): number;
  GetSpellVisualKit(): number;
  GetYaw(): number;
  Hide(): void;
  IsLoaded(): boolean;
  IsPreferringModelCollisionBounds(): boolean;
  IsShown(): boolean;
  IsUsingCenterForOrigin(): LuaMultiReturn<[boolean, boolean, boolean]>;
  IsVisible(): boolean;
  PlayAnimationKit(animationKit: number, isLooping?: boolean): void;
  SetAlpha(alpha: number): void;
  SetAnimation(animation: any, variation?: number, animSpeed?: number, animOffsetSeconds?: number): void;
  SetAnimationBlendOperation(blendOp: Enum.ModelBlendOperation): void;
  SetDesaturation(strength: number): void;
  SetGradientMask(gradientIndex0: number, gradientIndex1: number, gradientIndex2: number, gradientIndex3: number): void;
  SetGradientMaskWithDyes(grad0DyeColorID?: number, grad1DyeColorID?: number, grad2DyeColorID?: number): void;
  SetModelByCreatureDisplayID(creatureDisplayID: number, useActivePlayerCustomizations?: boolean): boolean;
  SetModelByFileID(asset: string, useMips?: boolean): boolean;
  SetModelByPath(asset: string, useMips?: boolean): boolean;
  SetModelByUnit(unit: string, sheatheWeapons?: boolean, autoDress?: boolean, hideWeapons?: boolean, usePlayerNativeForm?: boolean, holdBowString?: boolean, customRaceID?: number): boolean;
  SetModelByUnitCreatureDisplayID(unit: string): boolean;
  SetParticleOverrideScale(scale?: number): void;
  SetPitch(pitch: number): void;
  SetPlayerModelFromGlues(characterIndex?: number, sheatheWeapons?: boolean, autoDress?: boolean, hideWeapons?: boolean, usePlayerNativeForm?: boolean, customRaceID?: number): boolean;
  SetPosition(positionX: number, positionY: number, positionZ: number): void;
  /** If true, will try to use the collision bounds of models for sizing and centering. Will fall back to default model bounds if set to False, or if collision bounds are unavailable. */
  SetPreferModelCollisionBounds(preferCollisionBounds: boolean): void;
  SetRoll(roll: number): void;
  SetScale(scale: number): void;
  SetShown(show?: boolean): void;
  SetSpellVisualKit(spellVisualKitID?: number, oneShot?: boolean): void;
  SetUseCenterForOrigin(x?: boolean, y?: boolean, z?: boolean): void;
  SetYaw(yaw: number): void;
  Show(): void;
  StopAnimationKit(): void;
  TryOn(itemLinkOrItemModifiedAppearanceID: string, handSlotName?: string, spellEnchantmentID?: number): Enum.ItemTryOnReason | undefined;
}
interface Movie {
  EnableSubtitles(enable: boolean): void;
  StartMovie(movieID: number, looping?: boolean): LuaMultiReturn<[boolean, number]>;
  StartMovieByName(movieName: string, looping?: boolean, resolution?: number): LuaMultiReturn<[boolean, number]>;
  StopMovie(): void;
}
interface NamePlate {
  /** Returns true if this nameplate permits changes to its hit-test points. Updates are normally blocked for tainted code during combat, except on the tick a unit is first assigned or when untainted code updates hit-test points on the same tick. */
  CanChangeHitTestPoints(): boolean;
  /** Clears the anchor points that determine where the mouse interacts with the nameplate. */
  ClearAllHitTestPoints(): void;
  /** Returns the anchor points that determine where the mouse interacts with the nameplate. */
  GetHitTestPoints(): WoW.AnchorBinding[];
  /** Sets the anchor points that determine where the mouse interacts with the nameplate to fully encompass the target region. */
  SetAllHitTestPoints(relativeTo: ScriptRegion): void;
  /** Sets the anchor points that determine where the mouse interacts with the nameplate. */
  SetHitTestPoints(anchors: WoW.AnchorBinding[]): void;
  SetStackingBoundsFrame(frame: Frame): void;
}
interface NumericFormatter {
  FormatNumber(number: number): string;
}
interface NumericRuleFormatter {
  /** Adds a new breakpoint to the formatter. */
  AddBreakpoint(breakpoint: WoW.NumericRuleFormatBreakpoint): void;
  /** Removes all configured breakpoints from the formatter. */
  ClearBreakpoints(): void;
  /** Returns a new copy of this formatter. */
  Copy(): NumericRuleFormatter;
  /** Returns a list of all configured breakpoints on this formatter. */
  GetBreakpoints(): WoW.NumericRuleFormatBreakpoint[];
  /** Replaces all breakpoints on the formatter. */
  SetBreakpoints(breakpoints: WoW.NumericRuleFormatBreakpoint[]): void;
}
interface Object extends FrameScriptObject {
  ClearParentKey(): void;
  GetDebugName(preferParentKey?: boolean): string;
  /** Secret: SecretReturnsForAspect. */
  GetParent(): any;
  GetParentKey(): string;
  SetParentKey(parentKey: string, clearOtherKeys?: boolean): void;
}
interface OffScreenFrame {
  ApplySnapshot(texture: Texture, snapshotID: number): boolean;
  Flush(): void;
  GetMaxSnapshots(): number;
  IsSnapshotValid(snapshotID: number): boolean;
  SetMaxSnapshots(maxSnapshots: number): void;
  TakeSnapshot(): number | undefined;
  /** Unavailable in public builds */
  TestPrintToFile(snapshotID: number, filename: string): boolean;
  UsesNPOT(): boolean | undefined;
}
interface Path extends Animation {
  CreateControlPoint(name?: string, templateName?: string, order?: number): ControlPoint;
  GetControlPoints(): ControlPoint;
  GetCurveType(): any;
  GetMaxControlPointOrder(): number;
  SetCurveType(curveType: any): void;
}
interface PingPinFrame {
}
interface QuestPOI {
  GetNumTooltips(): number;
  GetTooltipIndex(index: number): number;
  UpdateMouseOverTooltip(x: number, y: number): LuaMultiReturn<[number | undefined, number | undefined]>;
}
interface Region extends ScriptRegion {
  /** Secret: SecretReturnsForAspect. */
  GetAlpha(): MaybeSecret<number>;
  GetDrawLayer(): LuaMultiReturn<[DrawLayer, number]>;
  /** Secret: SecretReturnsForAspect. */
  GetEffectiveScale(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetScale(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetVertexColor(): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  IsIgnoringParentAlpha(): boolean;
  IsIgnoringParentScale(): boolean;
  IsObjectLoaded(): boolean;
  SetAlpha(alpha: MaybeSecret<number>): void;
  SetAlphaFromBoolean(value: MaybeSecret<boolean>, alphaIfTrue?: MaybeSecret<number>, alphaIfFalse?: MaybeSecret<number>): void;
  SetDrawLayer(layer: DrawLayer, sublevel?: number): void;
  SetIgnoreParentAlpha(ignore: boolean): void;
  SetIgnoreParentScale(ignore: boolean): void;
  SetScale(scale: number): void;
  SetVertexColor(colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, a?: MaybeSecret<number>): void;
  SetVertexColorFromBoolean(value: MaybeSecret<boolean>, colorIfTrue: any, colorIfFalse: any): void;
}
interface Rotation extends Animation {
  GetDegrees(): number;
  GetOrigin(): LuaMultiReturn<[FramePoint, number, number]>;
  GetRadians(): number;
  SetDegrees(angle: number): void;
  SetOrigin(point: FramePoint, originX: number, originY: number): void;
  SetRadians(angle: number): void;
}
interface Scale extends Animation {
  GetOrigin(): LuaMultiReturn<[FramePoint, number, number]>;
  GetScale(): LuaMultiReturn<[number, number]>;
  GetScaleFrom(): LuaMultiReturn<[number, number]>;
  GetScaleTo(): LuaMultiReturn<[number, number]>;
  SetOrigin(point: FramePoint, originX: number, originY: number): void;
  SetScale(scaleX: number, scaleY: number): void;
  SetScaleFrom(scaleX: number, scaleY: number): void;
  SetScaleTo(scaleX: number, scaleY: number): void;
}
interface ScenarioPOI {
  GetScenarioTooltipText(): string | undefined;
  UpdateMouseOverTooltip(x: number, y: number): boolean;
}
interface ScriptRegion extends AnimatableObject {
  AdjustPointsOffset(x: number, y: number): void;
  /** Clears all points and immediately invalidates the rect. (Prior to 11.2.0, this would only invalidate rect immediately for AnchoringRestricted regions.) */
  ClearAllPoints(): void;
  ClearPoint(point: FramePoint): void;
  ClearPointsOffset(): void;
  GetNumPoints(): number;
  /** Secret: SecretWhenAnchoringSecret. */
  GetPoint(anchorIndex?: number, resolveCollapsed?: boolean): LuaMultiReturn<[MaybeSecret<FramePoint> | undefined, MaybeSecret<ScriptRegion> | undefined, MaybeSecret<FramePoint> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetPointByName(point: FramePoint, resolveCollapsed?: boolean): LuaMultiReturn<[MaybeSecret<FramePoint> | undefined, MaybeSecret<ScriptRegion> | undefined, MaybeSecret<FramePoint> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  SetAllPoints(relativeTo: ScriptRegion, doResize?: boolean): void;
  SetHeight(height: number): void;
  SetPoint(point: FramePoint, relativeTo: ScriptRegion, relativePoint: FramePoint, offsetX: number, offsetY: number): void;
  SetPointsOffset(x: number, y: number): void;
  SetSize(x: number, y: number): void;
  SetWidth(width: number): void;
  /** Secret: SecretReturnsForAspect. */
  CanChangeProtectedState(): MaybeSecret<boolean>;
  CanPropagateMouseClicks(): boolean;
  CanPropagateMouseMotion(): boolean;
  /** Remove all script handlers set through Scripts in XML or SetScript in Lua */
  ClearScripts(): void;
  CollapsesLayout(): boolean;
  EnableMouse(enable?: boolean): void;
  EnableMouseMotion(enable?: boolean): void;
  EnableMouseWheel(enable?: boolean): void;
  FocusEnter(fromMouseMotion?: boolean): void;
  FocusExit(fromMouseMotion?: boolean): void;
  /** Secret: SecretWhenAnchoringSecret. */
  GetBottom(): MaybeSecret<number> | undefined;
  /** Secret: SecretWhenAnchoringSecret. */
  GetCenter(): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetHeight(ignoreRect?: boolean): MaybeSecret<number>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetLeft(): MaybeSecret<number> | undefined;
  /** Secret: SecretWhenAnchoringSecret. */
  GetRect(): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetRight(): MaybeSecret<number> | undefined;
  GetRoundLayoutToNearestPixel(): boolean;
  /** Secret: SecretWhenAnchoringSecret. */
  GetScaledRect(): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  GetScript(scriptTypeName: string, bindingType?: Enum.ScriptBindingType): AnyFn;
  /** Secret: SecretWhenAnchoringSecret. */
  GetSize(ignoreRect?: boolean): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
  /** Secret: SecretReturnsForAspect. */
  GetSourceLocation(): MaybeSecret<string>;
  /** Secret: SecretWhenAnchoringSecret. */
  GetTop(): MaybeSecret<number> | undefined;
  /** Secret: SecretWhenAnchoringSecret. */
  GetWidth(ignoreRect?: boolean): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  HasScript(scriptName: string): MaybeSecret<boolean>;
  Hide(): void;
  HookScript(scriptTypeName: string, script: AnyFn, bindingType?: Enum.ScriptBindingType): boolean;
  /** Secret: SecretWhenAnchoringSecret. */
  Intersects(region: ScriptRegion): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsAnchoringRestricted(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsAnchoringSecret(): MaybeSecret<boolean>;
  IsCollapsed(): boolean;
  IsDragging(): boolean;
  IsMouseClickEnabled(): boolean;
  IsMouseEnabled(): boolean;
  IsMouseMotionEnabled(): boolean;
  IsMouseMotionFocus(): boolean;
  /** Secret: SecretWhenAnchoringSecret. */
  IsMouseOver(offsetTop?: number, offsetBottom?: number, offsetLeft?: number, offsetRight?: number): MaybeSecret<boolean>;
  IsMouseWheelEnabled(): boolean;
  /** Secret: SecretReturnsForAspect. */
  IsProtected(): LuaMultiReturn<[MaybeSecret<boolean>, MaybeSecret<boolean>]>;
  IsRectValid(): boolean;
  /** Secret: SecretReturnsForAspect. */
  IsShown(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsVisible(): MaybeSecret<boolean>;
  MouseDown(button?: string): void;
  MouseUp(button?: string): void;
  SetCollapsesLayout(collapsesLayout: boolean): void;
  SetMouseClickEnabled(enabled?: boolean): void;
  SetMouseMotionEnabled(enabled?: boolean): void;
  SetParent(parent?: Frame): void;
  SetPassThroughButtons(...rest: any[]): void;
  SetPropagateMouseClicks(propagate: boolean): void;
  SetPropagateMouseMotion(propagate: boolean): void;
  SetRoundLayoutToNearestPixel(enabled: boolean): void;
  SetScript(scriptTypeName: string, script?: AnyFn): void;
  SetShown(show?: boolean): void;
  ShouldButtonPassThrough(button: any): boolean;
  Show(): void;
}
interface ScrollFrame extends Frame {
  /** Secret: SecretReturnsForAspect. */
  GetHorizontalScroll(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetHorizontalScrollRange(): MaybeSecret<number>;
  GetScrollChild(): Frame;
  /** Secret: SecretReturnsForAspect. */
  GetVerticalScroll(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetVerticalScrollRange(): MaybeSecret<number>;
  SetHorizontalScroll(offset: number): void;
  SetScrollChild(scrollChild: Frame): void;
  SetVerticalScroll(offset: number): void;
  UpdateScrollChildRect(): void;
}
interface SecondsFormatter {
  /** Returns true if the given number of seconds is within an appropriate range for approximated formatting. */
  CanApproximate(seconds: number): boolean;
  /** Returns true if the formatter can promote values to higher interval bands. */
  CanRoundUpIntervals(): boolean;
  /** Returns true if the formatter should round the final unit up rather than down. */
  CanRoundUpLastUnit(): boolean;
  /** Returns the unit count that a given number of seconds will use for formatting. */
  EvaluateDesiredUnitCount(seconds: number): number;
  /** Returns the maximum interval band that a given number of seconds will use for formatting. */
  EvaluateMaxInterval(seconds: number): Enum.SecondsFormatterInterval;
  /** Returns the minimum interval band that a given number of seconds will use for formatting. */
  EvaluateMinInterval(seconds: number): Enum.SecondsFormatterInterval;
  /** Formats a number of seconds and returns the resulting string. */
  Format(seconds: number, abbreviation?: Enum.SecondsFormatterAbbreviation): string;
  /** Returns formatted string representing a zero second duration. */
  FormatZero(abbreviation?: Enum.SecondsFormatterAbbreviation): string;
  /** Returns the threshold below which numeric values are formatted as approximated strings. */
  GetApproximationSeconds(): number;
  /** Returns true if the formatter should lowercase all unit format strings. */
  GetConvertToLower(): boolean;
  /** Returns the default abbreviation mode used for formatting. */
  GetDefaultAbbreviation(): Enum.SecondsFormatterAbbreviation | undefined;
  /** Returns the desired unit count for formatting. */
  GetDesiredUnitCount(): number | undefined;
  /** Returns the desired unit count curve for formatting. */
  GetDesiredUnitCountCurve(): LuaCurveObject | undefined;
  /** Returns the maximum interval band permitted for formatting. */
  GetMaxInterval(): Enum.SecondsFormatterInterval | undefined;
  /** Returns the maximum interval band curve permitted for formatting. */
  GetMaxIntervalCurve(): LuaCurveObject | undefined;
  /** Returns the threshold below which a value will be formatted as a decimal number of seconds with one place for milliseconds (eg. '3.4') */
  GetMillisecondsThreshold(): number;
  /** Returns the minimum interval band permitted for formatting. */
  GetMinInterval(): Enum.SecondsFormatterInterval | undefined;
  /** Returns the minimum interval band curve permitted for formatting. */
  GetMinIntervalCurve(): LuaCurveObject | undefined;
  /** Returns how fractional seconds are rounded when not displaying milliseconds. */
  GetRounding(): Enum.SecondsFormatterRounding;
  /** Returns the whitespace stripping mode of the formatter. */
  GetStripIntervalWhitespace(): Enum.SecondsFormatterIntervalWhitespace;
  /** Resets all stored configuration of the formatter. */
  Reset(): void;
  /** Configures the formatter to render numeric values between zero and this value as approximated strings (eg. '< 1m'). */
  SetApproximationSeconds(seconds: number): void;
  /** Configures the formatter to promote intervals if values are large enough (eg. '60m' -> '1h'). */
  SetCanRoundUpIntervals(canRound: boolean): void;
  /** Configures the formatter to round the last formatted unit up, rather than down. */
  SetCanRoundUpLastUnit(canRound: boolean): void;
  /** Configures the formatter to convert all interval format strings to lowercase. */
  SetConvertToLower(convert: boolean): void;
  /** Sets the default abbreviation mode used for formatting. */
  SetDefaultAbbreviation(abbreviation: Enum.SecondsFormatterAbbreviation): void;
  /** Sets the desired unit count used for formatting. */
  SetDesiredUnitCount(count: number): void;
  /** Sets the desired unit count used for formatting to a curve that will be evaluated with seconds values to produce a desired unit count. */
  SetDesiredUnitCountCurve(curve: LuaCurveObject): void;
  /** Sets the maximum interval band used for formatting. */
  SetMaxInterval(interval: Enum.SecondsFormatterInterval): void;
  /** Sets the maximum interval band used for formatting to a curve that will be evaluated with seconds values to produce a value matching a SecondsFormatterInterval enum member. */
  SetMaxIntervalCurve(curve: LuaCurveObject): void;
  /** Sets the threshold below which a value will be formatted as a decimal number of seconds with one place for milliseconds (eg. '3.4') */
  SetMillisecondsThreshold(threshold: number): void;
  /** Sets the minimum interval band used for formatting. */
  SetMinInterval(interval: Enum.SecondsFormatterInterval): void;
  /** Sets the minimum interval band used for formatting to a curve that will be evaluated with seconds values to produce a value matching a SecondsFormatterInterval enum member. */
  SetMinIntervalCurve(curve: LuaCurveObject): void;
  /** Sets how fractional seconds are rounded when not displaying milliseconds. */
  SetRounding(rounding: Enum.SecondsFormatterRounding): void;
  /** Sets the whitespace stripping mode for the formatter. */
  SetStripIntervalWhitespace(strip: Enum.SecondsFormatterIntervalWhitespace): void;
}
interface SimpleCheckout {
  CancelOpenCheckout(): void;
  ClearFocus(): void;
  CloseCheckout(): void;
  CopyExternalLink(): void;
  OpenCheckout(checkoutID: number): boolean;
  OpenExternalLink(): void;
  SetFocus(): void;
  SetZoom(zoomLevel: number): void;
}
interface SimpleHTML extends Frame {
  GetContentHeight(): number;
  GetFont(textType: string): LuaMultiReturn<[string, number, any]>;
  GetFontObject(textType: string): Font;
  GetHyperlinkFormat(): string;
  GetIndentedWordWrap(textType: string): boolean;
  GetJustifyH(textType: string): JustifyHorizontal;
  GetJustifyV(textType: string): JustifyVertical;
  GetShadowColor(textType: string): LuaMultiReturn<[number, number, number, number]>;
  GetShadowOffset(textType: string): LuaMultiReturn<[number, number]>;
  GetSpacing(textType: string): number;
  GetTextColor(textType: string): LuaMultiReturn<[number, number, number, number]>;
  /** Secret: SecretReturnsForAspect. */
  GetTextData(): MaybeSecret<WoW.HTMLContentNode[]>;
  SetFont(textType: string, fontFile: string, height: number, flags: any): void;
  SetFontObject(textType: string, font: Font): void;
  SetHyperlinkFormat(format: string): void;
  SetIndentedWordWrap(textType: string, wordWrap: boolean): void;
  SetJustifyH(textType: string, justifyH: JustifyHorizontal): void;
  SetJustifyV(textType: string, justifyV: JustifyVertical): void;
  SetShadowColor(textType: string, colorR: number, colorG: number, colorB: number, a?: number): void;
  SetShadowOffset(textType: string, offsetX: number, offsetY: number): void;
  SetSpacing(textType: string, spacing: number): void;
  SetText(text: string, ignoreMarkup?: boolean): void;
  SetTextColor(textType: string, colorR: number, colorG: number, colorB: number, a?: number): void;
}
interface Slider extends Frame {
  Disable(): void;
  Enable(): void;
  GetMinMaxValues(): LuaMultiReturn<[number, number]>;
  GetObeyStepOnDrag(): boolean;
  GetOrientation(): Orientation;
  GetStepsPerPage(): number;
  GetThumbTexture(): Texture;
  GetValue(): number;
  GetValueStep(): number;
  IsDraggingThumb(): boolean;
  IsEnabled(): boolean;
  SetEnabled(enabled: boolean): void;
  SetMinMaxValues(minValue: number, maxValue: number): void;
  SetObeyStepOnDrag(obeyStepOnDrag: boolean): void;
  SetOrientation(orientation: Orientation): void;
  SetStepsPerPage(stepsPerPage: number): void;
  SetThumbTexture(asset: string | number): void;
  SetValue(value: number, treatAsMouseEvent?: boolean): void;
  SetValueStep(valueStep: number): void;
}
interface StatusBar extends Frame {
  GetFillStyle(): Enum.StatusBarFillStyle;
  /** Returns the current interpolated value displayed by the bar. Secret: SecretReturnsForAspect. */
  GetInterpolatedValue(): MaybeSecret<number>;
  /** Secret: SecretReturnsForAspect. */
  GetMinMaxValues(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
  GetOrientation(): Orientation;
  GetRenderMode(): Enum.StatusBarRenderMode;
  GetReverseFill(): boolean;
  GetRotatesTexture(): boolean;
  /** Secret: SecretReturnsForAspect. */
  GetStatusBarColor(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
  /** Secret: SecretReturnsForAspect. */
  GetStatusBarDesaturation(): MaybeSecret<number>;
  GetStatusBarTexture(): Texture;
  GetTimerDuration(): LuaDurationObject;
  /** Secret: SecretReturnsForAspect. */
  GetValue(): MaybeSecret<number>;
  /** Returns true if the status bar is currently interpolating toward a target value. Secret: SecretReturnsForAspect. */
  IsInterpolating(): MaybeSecret<boolean>;
  /** Secret: SecretReturnsForAspect. */
  IsStatusBarDesaturated(): MaybeSecret<boolean>;
  SetColorFill(colorR: number, colorG: number, colorB: number, a?: number): void;
  SetFillStyle(fillStyle: Enum.StatusBarFillStyle): void;
  SetMinMaxValues(minValue: MaybeSecret<number>, maxValue: MaybeSecret<number>, interpolation?: Enum.StatusBarInterpolation): void;
  SetOrientation(orientation: Orientation): void;
  SetRenderMode(renderMode: Enum.StatusBarRenderMode): void;
  SetReverseFill(isReverseFill: boolean): void;
  SetRotatesTexture(rotatesTexture: boolean): void;
  SetStatusBarColor(colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, a?: MaybeSecret<number>): void;
  SetStatusBarDesaturated(desaturated?: MaybeSecret<boolean>): void;
  SetStatusBarDesaturation(desaturation: MaybeSecret<number>): void;
  SetStatusBarTexture(asset: string | number): boolean;
  SetTimerDuration(duration: LuaDurationObject, interpolation?: Enum.StatusBarInterpolation, direction?: Enum.StatusBarTimerDirection): void;
  /** Immediately finishes any interpolation of the bar and snaps it to the target value. */
  SetToTargetValue(): void;
  SetValue(value: MaybeSecret<number>, interpolation?: Enum.StatusBarInterpolation): void;
}
interface TabardModel {
  GetLowerBackgroundFileName(): number;
  GetLowerBorderFile(): number;
  GetLowerEmblemFile(): number;
  GetUpperBackgroundFileName(): number;
  GetUpperBorderFile(): number;
  GetUpperEmblemFile(): number;
}
interface TabardModelBase {
  CanSaveTabardNow(): boolean;
  CycleVariation(variationIndex: number, delta: number): void;
  GetLowerEmblemTexture(texture: Texture): void;
  GetUpperEmblemTexture(texture: Texture): void;
  InitializeTabardColors(): void;
  IsGuildTabard(): boolean;
  Save(): void;
}
interface Texture extends TextureBase {
  AddMaskTexture(mask: MaskTexture): void;
  /** Secret: SecretReturnsForAspect. */
  GetMaskTexture(index: number): MaybeSecret<MaskTexture>;
  /** Secret: SecretReturnsForAspect. */
  GetNumMaskTextures(): MaybeSecret<number>;
  RemoveMaskTexture(mask: MaskTexture): void;
}
interface TextureBase extends Region {
  /** Disable radial progress bar rendering and restore standard texture display. */
  ClearRadialProgressBar(): void;
  ClearSVG(): void;
  /** Disable shader based nineslice texture rendering. Since SetAtlas will automatically load slice data for the atlas from the DB, can be useful if you want to disable nineslice after setting an atlas. */
  ClearTextureSlice(): void;
  ClearVertexOffsets(): void;
  GetAtlas(): string;
  GetBlendMode(): BlendMode;
  /** Secret: SecretReturnsForAspect. */
  GetDesaturation(): MaybeSecret<number>;
  GetHorizTile(): boolean;
  /** Returns the end angle offset of the radial progress bar as a normalized value (0 to 1). */
  GetRadialProgressBarEndOffset(): number;
  /** Returns the feather/blur amount applied to the radial progress bar edge. */
  GetRadialProgressBarFeather(): number;
  /** Returns the fill percentage of the radial progress bar (0 to 1). Secret: SecretReturnsForAspect. */
  GetRadialProgressBarPercent(): MaybeSecret<number>;
  /** Returns whether the radial progress bar fills in reverse (counterclockwise) direction. */
  GetRadialProgressBarReverse(): boolean;
  /** Returns the start angle offset of the radial progress bar as a normalized value (0 to 1). */
  GetRadialProgressBarStartOffset(): number;
  /** Secret: SecretReturnsForAspect. */
  GetRotation(): LuaMultiReturn<[MaybeSecret<number>, any]>;
  /** Secret: SecretReturnsForAspect. */
  GetTexCoord(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
  GetTexelSnappingBias(): number;
  GetTexture(): string | undefined;
  GetTextureFileID(): number;
  GetTextureFilePath(): string | undefined;
  GetTextureSliceMargins(): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined]>;
  GetTextureSliceMode(): Enum.UITextureSliceMode | undefined;
  GetVertTile(): boolean;
  GetVertexOffset(vertexIndex: number): LuaMultiReturn<[number, number]>;
  IsBlockingLoadRequested(): boolean;
  /** Secret: SecretReturnsForAspect. */
  IsDesaturated(): MaybeSecret<boolean>;
  IsSnappingToPixelGrid(): boolean;
  ResetTexCoord(): void;
  SetAtlas(atlas: MaybeSecret<string>, useAtlasSize?: boolean, filterMode?: any, resetTexCoords?: boolean, wrapModeHorizontal?: string, wrapModeVertical?: string): void;
  SetBlendMode(blendMode: BlendMode): void;
  SetBlockingLoadsRequested(blocking?: boolean): void;
  SetColorTexture(colorR: MaybeSecret<number>, colorG: MaybeSecret<number>, colorB: MaybeSecret<number>, a?: MaybeSecret<number>): void;
  SetDesaturated(desaturated?: MaybeSecret<boolean>): void;
  SetDesaturation(desaturation: MaybeSecret<number>): void;
  SetGradient(orientation: Orientation, minColor: any, maxColor: any): void;
  SetHorizTile(tiling?: boolean): void;
  SetMask(file: string): void;
  /** Sets the end angle offset of the radial progress bar as a normalized value (0 to 1). */
  SetRadialProgressBarEndOffset(offset: number): void;
  /** Sets the feather/blur amount applied to the radial progress bar edge (higher = more gradual falloff). */
  SetRadialProgressBarFeather(feather: number): void;
  /** Sets the fill percentage of the radial progress bar (0 to 1). */
  SetRadialProgressBarPercent(percent: MaybeSecret<number>): void;
  /** Sets whether the radial progress bar fills in reverse (counterclockwise) direction. */
  SetRadialProgressBarReverse(reverse: boolean): void;
  /** Sets the start angle offset of the radial progress bar as a normalized value (0 to 1), where 0 is at the bottom. */
  SetRadialProgressBarStartOffset(offset: number): void;
  SetRotation(radians: MaybeSecret<number>, normalizedRotationPoint?: any): void;
  SetSVG(svgAsset: MaybeSecret<string>): boolean;
  SetSnapToPixelGrid(snap?: boolean): void;
  SetSpriteSheetCell(cell: MaybeSecret<number>, numRows: number, numColumns: number, cellWidth?: number, cellHeight?: number): void;
  SetTexCoord(left: MaybeSecret<number>, right: MaybeSecret<number>, bottom: MaybeSecret<number>, top: MaybeSecret<number>): void;
  SetTexelSnappingBias(bias: number): void;
  SetTexture(textureAsset?: MaybeSecret<string>, wrapModeHorizontal?: MaybeSecret<string>, wrapModeVertical?: MaybeSecret<string>, filterMode?: MaybeSecret<string>): boolean;
  /** Enables nineslice texture rendering using the specified pixel margins. Preferred over legacy nineslice approach that uses 9 separate textures. */
  SetTextureSliceMargins(left: number, top: number, right: number, bottom: number): void;
  /** Controls whether the center and sides are Stretched or Tiled when using nineslice texture rendering. Defaults to Stretched. */
  SetTextureSliceMode(sliceMode: Enum.UITextureSliceMode): void;
  SetVertTile(tiling?: boolean): void;
  SetVertexOffset(vertexIndex: number, offsetX: number, offsetY: number): void;
}
interface TextureCoordTranslation extends Animation {
  GetOffset(): LuaMultiReturn<[number, number]>;
  SetOffset(offsetU: number, offsetV: number): void;
}
interface TimedSignalMap {
  /** Cancels all scheduled signals. */
  CancelAllSignals(): void;
  /** Cancels the scheduled signal for the specified key, if one exists. */
  CancelSignal(key: number): void;
  /** Returns the next key due to signal along with its scheduled time. */
  GetNextSignal(): LuaMultiReturn<[number, number]>;
  /** Returns the number of keys currently scheduled to signal. */
  GetSignalCount(): number;
  /** Returns the absolute time at which the specified key is scheduled to signal. */
  GetSignalTime(key: number): number | undefined;
  /** Returns whether the specified key is currently scheduled to signal. */
  HasSignal(key: number): boolean;
  /** Schedules the specified key to signal after a delay from the current time, replacing any existing schedule for that key. */
  SignalAfter(key: number, secondsFromNow: number): void;
  /** Schedules the specified key to signal at an absolute time, replacing any existing schedule for that key. */
  SignalAt(key: number, time: number): void;
}
interface Translation extends Animation {
  GetOffset(): LuaMultiReturn<[number, number]>;
  SetOffset(offsetX: number, offsetY: number): void;
}
interface UnitHealPredictionCalculator {
  /** Calculates the percentage of current unit health and evaluates it against the supplied curve. */
  EvaluateCurrentHealthPercent(curve: LuaCurveObjectBase): any;
  /** Calculates the percentage of missing unit health and evaluates it against the supplied curve. */
  EvaluateMissingHealthPercent(curve: LuaCurveObjectBase): any;
  /** Returns the base amount of unit health. */
  GetCurrentHealth(): number;
  /** Returns the percentage of current unit health. */
  GetCurrentHealthPercent(): number;
  /** Returns the configured damage absorb clamping mode. */
  GetDamageAbsorbClampMode(): Enum.UnitDamageAbsorbClampMode;
  /** Calculates damage absorb values and clamping according to the configured options. */
  GetDamageAbsorbs(): LuaMultiReturn<[number, boolean]>;
  /** Returns the configured heal absorb clamping mode. */
  GetHealAbsorbClampMode(): Enum.UnitHealAbsorbClampMode;
  /** Returns the configured heal absorb processing mode. */
  GetHealAbsorbMode(): Enum.UnitHealAbsorbMode;
  /** Calculates heal absorb values and clamping according to the configured options. */
  GetHealAbsorbs(): LuaMultiReturn<[number, boolean]>;
  /** Returns the configured incoming heal clamping mode. */
  GetIncomingHealClampMode(): Enum.UnitIncomingHealClampMode;
  /** Returns the configured incoming heal maximum overflow percentage. */
  GetIncomingHealOverflowPercent(): number;
  /** Calculates incoming heal values and clamping according to the configured options. */
  GetIncomingHeals(): LuaMultiReturn<[number, number, number, boolean]>;
  /** Returns the maximum clamping amount for damage absorbs. */
  GetMaximumDamageAbsorbs(): number;
  /** Returns the maximum clamping amount for heal absorbs. */
  GetMaximumHealAbsorbs(): number;
  /** Returns the base amount of maximum unit health. */
  GetMaximumHealth(): number;
  /** Returns the configured maximum health mode. */
  GetMaximumHealthMode(): Enum.UnitMaximumHealthMode;
  /** Returns the maximum clamping amount for incoming heals. */
  GetMaximumIncomingHeals(): number;
  /** Returns the base amount of missing unit health. */
  GetMissingHealth(): number;
  /** Returns the percentage of missing unit health. */
  GetMissingHealthPercent(): number;
  /** Returns the raw total figures used for data calculations. */
  GetPredictedValues(): WoW.UnitHealPredictionValues;
  /** Returns the base total amount of all applied damage absorb shields. */
  GetTotalDamageAbsorbs(): number;
  /** Returns the base total amount of all applied heal absorption effects. */
  GetTotalHealAbsorbs(): number;
  /** Returns the base total amount of all incoming heals. */
  GetTotalIncomingHeals(): number;
  /** Returns the base total amount of all incoming heals from the healer unit, if any. */
  GetTotalIncomingHealsFromHealer(): number;
  /** Returns true if the object has been configured with any secret values. */
  HasSecretValues(): boolean;
  /** Resets all stored state on the object. */
  Reset(): void;
  /** Resets all stored healing values used for calculations. */
  ResetPredictedValues(): void;
  /** Changes the clamping mode used when calculating damage absorb amounts. */
  SetDamageAbsorbClampMode(damageAbsorbClampMode: Enum.UnitDamageAbsorbClampMode): void;
  /** Changes the clamping mode used when calculating heal absorb amounts. */
  SetHealAbsorbClampMode(healAbsorbClampMode: Enum.UnitHealAbsorbClampMode): void;
  /** Changes the processing mode used when calculating both heal absorb and incoming heal amounts. */
  SetHealAbsorbMode(healAbsorbMode: Enum.UnitHealAbsorbMode): void;
  /** Changes the clamping mode used when calculating incoming heal amounts. */
  SetIncomingHealClampMode(incomingHealClampMode: Enum.UnitIncomingHealClampMode): void;
  /** Changes the maximum overflow percentage for incoming heals. Increasing this to a value over 1.0 will mean that incoming heals can extend beyond maximum health. */
  SetIncomingHealOverflowPercent(incomingHealOverflowPercent: number): void;
  /** Changes the calculation mode for maximum health values used for clamping. */
  SetMaximumHealthMode(maximumHealthMode: Enum.UnitMaximumHealthMode): void;
  /** Sets the healing values used for all calculations. */
  SetPredictedValues(predictedValues: WoW.UnitHealPredictionValues): void;
  /** Resets all state on the object, and clears the secret values flag. */
  SetToDefaults(): void;
}
interface UnitPositionFrame {
  AddUnit(unitTokenString: string, asset: string | number, width?: number, height?: number, r?: number, g?: number, b?: number, a?: number, sublayer?: number, showFacing?: boolean): void;
  ClearUnits(): void;
  FinalizeUnits(): void;
  GetMouseOverUnits(): Enum.UnitTokenType;
  GetPlayerPingScale(): number;
  GetUiMapID(): number;
  SetPlayerPingScale(scale: number): void;
  SetPlayerPingTexture(textureType: Enum.PingTextureType, asset: string, width?: number, height?: number): void;
  SetUiMapID(mapID: number): void;
  SetUnitColor(unit: Enum.UnitTokenType, colorR: number, colorG: number, colorB: number, colorA: number): void;
  StartPlayerPing(duration?: number, fadeDuration?: number): void;
  StopPlayerPing(): void;
}
interface VectorGraphics {
  ClearSVG(): void;
  GetSVGFileID(): number;
  HasSVG(): boolean;
  SetSVG(svgAsset: string): boolean;
}
interface VertexColor extends Animation {
  GetEndColor(): any;
  GetStartColor(): any;
  SetEndColor(color: any): void;
  SetStartColor(color: any): void;
}
