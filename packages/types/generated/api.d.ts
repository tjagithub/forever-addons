/** @noSelfInFile */
declare function GetSecondsUntilParentalControlsKick(): number | undefined;
declare function GetSpecializationInfoForClassID(classID: number, index: number, gender?: Enum.UnitSex): LuaMultiReturn<[number, string, string, number, string, boolean, boolean, number | undefined, number | undefined]>;
declare function GetSpecializationInfoForSpecID(specID: number, gender?: Enum.UnitSex): LuaMultiReturn<[number, string, string, number, string, boolean, boolean, number | undefined, number | undefined]>;
declare function GetSpecializationNameForSpecID(specID: number, gender?: Enum.UnitSex): string | undefined;
declare function GetSpecializationSystem(): Enum.SpecializationSystem;
declare function HasLootSpecializations(): boolean;
declare function AbbreviateLargeNumbers(number: MaybeSecret<number>, options?: MaybeSecret<WoW.NumberAbbrevOptions>): string;
declare function AbbreviateNumbers(number: MaybeSecret<number>, options?: MaybeSecret<WoW.NumberAbbrevOptions>): string;
declare function BreakUpLargeNumbers(largeNumber: MaybeSecret<number>, natural?: boolean): string;
declare function CaseAccentInsensitiveParse(name: string): string;
declare function CreateAbbreviateConfig(data: WoW.NumberAbbreviationBreakpoint[]): AbbreviateConfig;
declare function DeclineName(name: string, gender: Enum.UnitSex | undefined, declensionSet: number, namePartType?: Enum.NamePartType): string;
declare function GetDefaultAbbreviationBreakpoints(locale?: WoW.WowLocale): WoW.NumberAbbreviationBreakpoint[];
declare function GetNumDeclensionSets(name: string, gender?: Enum.UnitSex, namePartType?: Enum.NamePartType): number;
declare function IsEuropeanNumbers(): boolean;
declare function LocalizedClassList(isFemale?: boolean): any;
declare function SetEuropeanNumbers(enabled: boolean): void;
declare function CalculateStringEditDistance(firstString: string, secondString: string): number;
declare function ConsoleEcho(command: string, addToHistory?: boolean, prefix?: string): boolean;
declare function ConsoleExec(command: string, addToHistory?: boolean): boolean;
declare function ConsoleGetAllCommands(): WoW.ConsoleCommandInfo[];
declare function ConsoleGetColorFromType(colorType: Enum.ConsoleColorType): any;
declare function ConsoleGetFontHeight(): number;
declare function ConsoleIsActive(): boolean;
declare function ConsolePrintAllMatchingCommands(partialCommandText: string): void;
declare function ConsoleSetFontHeight(fontHeightInPixels: number): void;
declare function SetConsoleKey(keystring: string): void;
declare function IsCollisionEnabled(): boolean;
declare function ToggleAnimKitDisplay(): void;
declare function ToggleCollision(): void;
declare function ToggleCollisionDisplay(): void;
declare function ToggleDebugAIDisplay(): void;
declare function ToggleGravity(): void;
declare function TogglePlayerBounds(): void;
declare function TogglePortals(): void;
declare function ToggleTris(): void;
declare function GetCameraFOVDefaults(): LuaMultiReturn<[number, number, number]>;
declare function GetUICameraInfo(uiCameraID: number): LuaMultiReturn<[number, number, number, number, number, number, number, number, number, boolean]>;
declare function CreateFontFamily(name: string, members: WoW.CreateFontFamilyMemberInfo[]): Font;
declare function GetFontInfo(fontObject: Font): WoW.FontScriptInfo | undefined;
declare function GetFonts(): string[];
declare function GetAvailableBandwidth(): number;
declare function GetBackgroundLoadingStatus(): number;
declare function GetDownloadedPercentage(): number;
declare function GetFileStreamingStatus(): number;
declare function AssistUnit(name?: string, exactMatch?: boolean): void;
declare function AttackTarget(): void;
declare function ClearFocus(): void;
declare function ClearTarget(): boolean;
declare function FocusUnit(name?: string): void;
declare function IsTargetLoose(): boolean;
declare function SetPreferredGamepadInteractTarget(unit?: string): void;
declare function TargetDirectionEnemy(facing: number, coneAngle?: number): void;
declare function TargetDirectionFinished(): void;
declare function TargetDirectionFriend(facing: number, coneAngle?: number): void;
declare function TargetLastEnemy(): void;
declare function TargetLastFriend(): void;
declare function TargetLastTarget(): void;
declare function TargetNearest(reverse?: boolean): void;
declare function TargetNearestEnemy(reverse?: boolean): void;
declare function TargetNearestEnemyPlayer(reverse?: boolean): void;
declare function TargetNearestFriend(reverse?: boolean): void;
declare function TargetNearestFriendPlayer(reverse?: boolean): void;
declare function TargetNearestPartyMember(reverse?: boolean): void;
declare function TargetNearestRaidMember(reverse?: boolean): void;
declare function TargetPriorityHighlightEnd(): void;
declare function TargetPriorityHighlightStart(useStartDelay?: boolean): void;
declare function TargetToggle(): void;
declare function TargetUnit(name?: string, exactMatch?: boolean): void;
declare function GetGameTime(): LuaMultiReturn<[number, number]>;
declare function GetLocalGameTime(): LuaMultiReturn<[number, number]>;
declare function GetServerTime(): number;
declare function GetSessionTime(): number;
declare function GetTickTime(): number;
declare function GetTime(): number;
declare function IsUsingFixedTimeStep(): boolean;
declare function GetAreaText(): string;
declare function GetMinimapZoneText(): string;
declare function GetRealZoneText(mapID?: number): string;
declare function GetSubZoneText(): string;
declare function GetZoneText(): string;
declare function GetGameMessageInfo(gameErrorIndex: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined]>;
declare function NotWhileDeadError(): void;
declare function GetThreatStatusColor(gameErrorIndex: number): LuaMultiReturn<[number, number, number]>;
declare function IsThreatWarningEnabled(): boolean;
declare function LaunchURL(url: string): void;
declare function LoadURLIndex(index: number, param?: number): void;
declare function AddSourceLocationExclude(fileName: string): void;
/** Returns true if the immediate calling function has appropriate permissions to access and operate on all supplied values. */
declare function canaccessallvalues(...rest: any[]): boolean;
/** Returns true if the immediate calling function has appropriate permissions to access or operate on secret values. */
declare function canaccesssecrets(): boolean;
declare function CreateFrameWithOptions(options: WoW.CreateFrameOptions): Frame;
declare function CreateFromMixins(...rest: any[]): any;
/** Creates a secure delegate closure for a Lua function. The delegate invokes the original function in a protected call context with secure execution taint, and supports passing and returning values directly. */
declare function CreateSecureDelegate(luaFunction: any, options?: WoW.SecureDelegateOptions): any;
declare function CreateWindow(popupStyle?: boolean, topMost?: boolean): any | undefined;
/** Removes the ability for the immediate calling function to access secret values. */
declare function dropsecretaccess(): void;
/** Invokes the '__dump' metamethod on any value (if present), returning its result. */
declare function dumpobject(value?: any): any | undefined;
declare function GetCallstackHeight(): number;
declare function GetCurrentEventID(): number | undefined;
declare function GetErrorCallstackHeight(): number | undefined;
declare function GetEventTime(eventProfileIndex: number): LuaMultiReturn<[number | undefined, number | undefined, string | undefined, number | undefined]>;
declare function GetForbiddenObjectTable(object: FrameScriptObject): FrameScriptObject;
declare function GetScriptBucketThrottleLimits(): WoW.ScriptBucketThrottleLimits;
declare function GetSourceLocation(): string | undefined;
/** Applies a given function over all supplied values individually, replacing the value with the result of the call. */
declare function mapvalues(func: any, ...rest: any[]): any;
declare function Mixin(object: any, ...rest: any[]): any;
declare function RegisterEventCallback(eventName: string, callback: WoW.EventCallbackType): void;
declare function RegisterUnitEventCallback(eventName: string, callback: WoW.EventCallbackType, unit: string): void;
declare function RunScript(text: string): void;
/** Returns a transformed list of values with inputs that are secret values replaced by nil values. */
declare function scrubsecretvalues(...rest: any[]): any;
/** Returns a transformed list of values with inputs that are either secret or are not string, number, or boolean type replaced by nil values. */
declare function scrub(...rest: any[]): any;
/** Unwraps all supplied secrets, converting them back to regular values. */
declare function secretunwrap(...rest: any[]): any;
/** Converts all supplied values to secret values, preventing most operations on them from occurring on tainted code paths. */
declare function secretwrap(...rest: any[]): any;
/** Invokes a named method on an object with a secure call barrier that prevents errors or taint from function lookup and execution from propagating to the caller. */
declare function securecallmethod(object: any, method: string, ...rest: any[]): any;
/** Securely copies a Lua value. Tables are deep-copied with recursive and shared references preserved. Copied values receive the current execution taint. */
declare function securecopy(value?: any, options?: WoW.SecureCopyOptions): any;
declare function SetErrorCallstackHeight(height?: number): void;
declare function settablesecurity(table: any, option: Enum.TableSecurityOption): void;
declare function UnregisterEventCallback(eventName: string, callback: WoW.EventCallbackType): void;
declare function UnregisterUnitEventCallback(eventName: string, callback: WoW.EventCallbackType, unit: string): void;
/** Starts a timer for profiling. The final time can be obtained by calling debugprofilestop. */
declare function debugprofilestart(): void;
/** Returns the time in milliseconds since the last debugprofilestart call. */
declare function debugprofilestop(): number;
declare function GetAvailableLocaleInfo(ignoreLocaleRestrictions?: boolean): WoW.LocaleInfo[];
declare function GetAvailableLocales(ignoreLocaleRestrictions?: boolean): string;
declare function GetCurrentRegion(): number;
declare function GetLocale(): string;
declare function GetOSLocale(): string;
declare function CanUpgradeToCurrentExpansion(): boolean;
declare function DoesCurrentLocaleSellExpansionLevels(): boolean;
declare function GetAccountExpansionLevel(): number;
declare function GetClientDisplayExpansionLevel(): number;
declare function GetCreditsDisplayInfo(): WoW.CreditsDisplayInfo[];
declare function GetCurrentRegionName(): string;
declare function GetExpansionDisplayInfo(expansionLevel: number, desiredReleaseType?: Enum.ReleaseType): WoW.ExpansionDisplayInfo | undefined;
declare function GetExpansionForLevel(playerLevel: number): number | undefined;
declare function GetExpansionLevel(): number;
declare function GetExpansionTrialInfo(): LuaMultiReturn<[boolean, number | undefined]>;
/** Maps an expansion level to a maximum character level for that expansion. */
declare function GetMaxLevelForExpansionLevel(expansionLevel: number): number;
declare function GetMaxLevelForLatestExpansion(): number;
declare function GetMaxLevelForPlayerExpansion(): number;
declare function GetMaximumExpansionLevel(): number;
declare function GetMinimumExpansionLevel(): number;
declare function GetNumExpansions(): number;
declare function GetServerExpansionLevel(): number;
declare function GetUpgradeExpansionLevel(): number;
declare function IsDemonHunterAvailable(): boolean;
declare function IsExpansionTrial(): boolean;
declare function IsTrialAccount(): boolean;
declare function IsVeteranTrialAccount(): boolean;
declare function SendSubscriptionInterstitialResponse(response: Enum.SubscriptionInterstitialResponseType): void;
declare function ShouldShowExpansionUpgradeBanner(): boolean;
declare function AreDangerousScriptsAllowed(): boolean;
declare function SetAllowDangerousScripts(allowed?: boolean): void;
declare function CopyToClipboard(text: string, removeMarkup?: boolean): number;
declare function GetTimePreciseSec(): number;
declare function CanEjectPassengerFromSeat(virtualSeatIndex: number): boolean;
declare function CanSwitchVehicleSeat(): boolean;
/** Secret: SecretReturns. */
declare function ClosestGameObjectPosition(gameObjectID: number): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
/** Secret: SecretReturns. */
declare function ClosestUnitPosition(creatureID: number): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
declare function CreateUnitHealPredictionCalculator(): UnitHealPredictionCalculator;
declare function EjectPassengerFromSeat(virtualSeatIndex: number): void;
/** Secret: SecretWhenUnitPowerRestricted. */
declare function GetComboPoints(unit: string, target: string): MaybeSecret<number>;
declare function GetNegativeCorruptionEffectInfo(): WoW.CorruptionEffectInfo[];
/** Secret: SecretWhenUnitPowerRestricted. */
declare function GetUnitChargedPowerPoints(unit: string): MaybeSecret<number[]> | undefined;
/** Secret: SecretWhenUnitSpellCastRestricted. */
declare function GetUnitEmpowerHoldAtMaxTime(unit: string): MaybeSecret<number>;
/** Secret: SecretWhenUnitSpellCastRestricted. */
declare function GetUnitEmpowerMinHoldTime(unit: string): MaybeSecret<number>;
/** Secret: SecretWhenUnitSpellCastRestricted. */
declare function GetUnitEmpowerStageDuration(unit: string, index: number): MaybeSecret<number>;
declare function GetUnitHealthModifier(unit: string): number;
declare function GetUnitMaxHealthModifier(unit: string): number;
declare function GetUnitPowerBarInfo(unitToken: string): WoW.UnitPowerBarInfo | undefined;
declare function GetUnitPowerBarInfoByID(barID: number): WoW.UnitPowerBarInfo | undefined;
declare function GetUnitPowerBarStrings(unitToken: string): LuaMultiReturn<[string | undefined, string | undefined, string | undefined]>;
declare function GetUnitPowerBarStringsByID(barID: number): LuaMultiReturn<[string | undefined, string | undefined, string | undefined]>;
declare function GetUnitPowerBarTextureInfo(unitToken: string, textureIndex: number, timerIndex?: number): LuaMultiReturn<[number, number, number, number, number]>;
declare function GetUnitPowerBarTextureInfoByID(barID: number, textureIndex: number): LuaMultiReturn<[number, number, number, number, number]>;
declare function GetUnitPowerModifier(unit: string): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetUnitSpeed(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
declare function GetUnitTotalModifiedMaxHealthPercent(unit: string): number;
declare function GetVehicleUIIndicator(vehicleIndicatorID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
declare function GetVehicleUIIndicatorSeat(vehicleIndicatorID: number, indicatorSeatIndex: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
declare function IsFalling(unit?: string): boolean;
declare function IsFlying(unit?: string): boolean;
declare function IsPlayerInGuildFromGUID(playerGUID: string): boolean;
declare function IsSubmerged(unit?: string): boolean;
declare function IsSwimming(unit?: string): boolean;
declare function IsUnitModelReadyForUI(unitToken: string): boolean;
declare function PlayerIsPVPInactive(unit: string): boolean;
/** If the unit is currently casting a spell, returns whether spell's target unit is the player. Returns false if the unit is not casting a spell or the spell has no target. Secret: SecretReturns. */
declare function PlayerIsSpellTarget(unit: string): MaybeSecret<boolean>;
declare function PlayerVehicleHasComboPoints(): boolean;
declare function RegionalUniqueNamesEnabled(): boolean;
declare function ReportPlayerIsPVPAFK(unit: string): void;
declare function ResistancePercent(resistance: number, casterLevel: number): number;
declare function SetPortraitTexture(textureObject: Texture, unitToken: string, disableMasking?: boolean): void;
declare function SetPortraitTextureFromCreatureDisplayID(textureObject: Texture, creatureDisplayID: number): void;
declare function SetUnitCursorTexture(textureObject: Texture, unit: string, style?: Enum.CursorStyle, includeLowPriority?: boolean, preferGamepadIcon?: boolean): boolean;
declare function UnitAffectingCombat(unit: string): boolean;
declare function UnitAlliedRaceInfo(unit: string): LuaMultiReturn<[boolean, boolean]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitArmor(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitAttackPower(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitAttackSpeed(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
declare function UnitBattlePetLevel(unit: string): number | undefined;
declare function UnitBattlePetSpeciesID(unit: string): number | undefined;
declare function UnitBattlePetType(unit: string): number | undefined;
declare function UnitCanAssist(unit: string, target: string, canAssistImmunePC?: boolean, canAssistUninteractable?: boolean): boolean;
declare function UnitCanAttack(unit: string, target: string): boolean;
declare function UnitCanCooperate(unit: string, target: string): boolean;
declare function UnitCanPetBattle(unit: string, target: string): boolean;
/** Secret: SecretReturns. */
declare function UnitCastingDuration(unit: string): MaybeSecret<LuaDurationObject> | undefined;
/** Secret: SecretWhenUnitSpellCastRestricted. */
declare function UnitCastingInfo(unit: string): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<string>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, boolean, MaybeSecret<string>, MaybeSecret<boolean> | undefined, MaybeSecret<number>, number | undefined, number]>;
declare function UnitChannelDuration(unit: string): LuaDurationObject | undefined;
/** Secret: SecretWhenUnitSpellCastRestricted. */
declare function UnitChannelInfo(unit: string): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<string>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, boolean, MaybeSecret<boolean> | undefined, MaybeSecret<number>, boolean, number, number | undefined]>;
declare function UnitChromieTimeID(unit: string): number;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitClass(unit: string): LuaMultiReturn<[MaybeSecret<string> | undefined, MaybeSecret<string> | undefined, MaybeSecret<number> | undefined]>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitClassBase(unit: string): LuaMultiReturn<[MaybeSecret<string> | undefined, MaybeSecret<number> | undefined]>;
declare function UnitClassFromGUID(unitGUID: MaybeSecret<string>): LuaMultiReturn<[MaybeSecret<string> | undefined, string | undefined, number | undefined]>;
declare function UnitClassification(unit: string): string;
declare function UnitControllingVehicle(unit: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitCreatureFamily(unit: string): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitCreatureID(unit: string): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitCreatureType(unit: string): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitDamage(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitDefenseSkill(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitThreatValuesRestricted. */
declare function UnitDetailedThreatSituation(unit: string, mobGUID: string): LuaMultiReturn<[MaybeSecret<boolean> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
declare function UnitDistanceSquared(unit: string): LuaMultiReturn<[number, boolean]>;
declare function UnitEffectiveLevel(name: string): number;
/** Returns a duration object that includes the duration of an empowered cast channel. */
declare function UnitEmpoweredChannelDuration(unit: string, includeHoldAtMaxTime?: boolean): LuaDurationObject | undefined;
/** Returns a vector of duration objects that measure the time spans for each individual stage in an empowered channel, with hold-at-max time included as the last element. */
declare function UnitEmpoweredStageDurations(unit: string): LuaDurationObject[] | undefined;
/** Returns a vector of percentages that describe how much of the total duration of an empowered channel is occupied by a stage. */
declare function UnitEmpoweredStagePercentages(unit: string, includeHoldAtMaxTime?: boolean): number[] | undefined;
declare function UnitExists(unit?: string): boolean;
declare function UnitFactionGroup(unitName: string, checkDisplayRace?: boolean): LuaMultiReturn<[string, string]>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitFullName(unit: string): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<string>]>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitGUID(unit: string): MaybeSecret<string> | undefined;
declare function UnitGetDetailedHealPrediction(unit: string, healerUnit: string | undefined, healPredictionCalculator: UnitHealPredictionCalculator): void;
/** Secret: SecretReturns. */
declare function UnitGetIncomingHeals(unit: string, healerGUID?: string): MaybeSecret<number> | undefined;
/** Secret: SecretReturns. */
declare function UnitGetTotalAbsorbs(unit: string): MaybeSecret<number>;
/** Secret: SecretReturns. */
declare function UnitGetTotalHealAbsorbs(unit: string): MaybeSecret<number>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitGroupRolesAssigned(unit?: string): MaybeSecret<string>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitGroupRolesAssignedEnum(unit?: string): MaybeSecret<number>;
declare function UnitHPPerStamina(unit: string): number;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitHasEffectivelyTankAura(unit?: string): MaybeSecret<boolean>;
declare function UnitHasLootInteraction(unit: string): boolean;
declare function UnitHasMouseoverHighlight(unit: string): boolean;
declare function UnitHasPowerType(unitToken: string, powerType: Enum.PowerType): boolean;
declare function UnitHasRelicSlot(unit: string): boolean;
declare function UnitHasVehiclePlayerFrameUI(unit?: string): boolean;
declare function UnitHasVehicleUI(unit?: string): boolean;
/** Secret: SecretWhenUnitHealthMaxRestricted. */
declare function UnitHealthMax(unit: string): MaybeSecret<number>;
/** Result of UnitHealthMax() - UnitHealth() Secret: SecretReturns. */
declare function UnitHealthMissing(unit: string, usePredicted?: boolean): MaybeSecret<number>;
/** Returns percent of health remaining - can be scaled via a curve for display purposes Secret: SecretReturns, SecretWhenCurveSecret. */
declare function UnitHealthPercent(unit: string, usePredicted?: boolean, curve?: LuaCurveObjectBase): any;
/** Secret: SecretReturns. */
declare function UnitHealth(unit: string, usePredicted?: boolean): MaybeSecret<number>;
declare function UnitHonor(unit: string): number;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitHonorLevel(unit: string): MaybeSecret<number>;
declare function UnitHonorMax(unit: string): number;
declare function UnitInAnyGroup(unit?: string, partyIndex?: number): boolean;
declare function UnitInBattleground(unit?: string, partyIndex?: number): number | undefined;
/** Checks whether this unit cannot see your party chat because it is in an instance group */
declare function UnitInOtherParty(unit: string): boolean;
declare function UnitInParty(unit?: string, partyIndex?: number): boolean;
declare function UnitInPartyIsAI(unit?: string): boolean;
declare function UnitInPartyShard(unit: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitInRaid(unit?: string, partyIndex?: number): MaybeSecret<number> | undefined;
/** Secret: SecretReturns. */
declare function UnitInRange(unit: string): LuaMultiReturn<[MaybeSecret<boolean>, MaybeSecret<boolean>]>;
declare function UnitInSubgroup(unit?: string, partyIndex?: number): boolean;
declare function UnitInVehicle(unit: string): boolean;
declare function UnitInVehicleControlSeat(unit?: string): boolean;
declare function UnitInVehicleHidesPetFrame(unit?: string): boolean;
/** Secret: SecretInChatMessagingLockdown. */
declare function UnitIsAFK(unit: string): MaybeSecret<boolean>;
declare function UnitIsBattlePet(unit: string): boolean | undefined;
declare function UnitIsBattlePetCompanion(unit: string): boolean;
declare function UnitIsBossMob(unit: string): boolean;
/** Secret: SecretWhenUnitPossessionRestricted. */
declare function UnitIsCharmed(unit?: string): MaybeSecret<boolean>;
declare function UnitIsConnected(unit: string): boolean;
declare function UnitIsControlling(unit: string): boolean;
declare function UnitIsCorpse(unit?: string): boolean;
/** Secret: SecretInChatMessagingLockdown. */
declare function UnitIsDND(unit: string): MaybeSecret<boolean>;
declare function UnitIsDead(unit: string): boolean;
declare function UnitIsDeadOrGhost(unit: string): boolean;
declare function UnitIsEnemy(unit: string, target: string): boolean;
declare function UnitIsFeignDeath(unit: string): boolean;
declare function UnitIsFriend(unit: string, target: string): boolean;
declare function UnitIsGameObject(unit?: string): boolean;
declare function UnitIsGhost(unit: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitIsGroupAssistant(unit: string): MaybeSecret<boolean>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitIsGroupLeader(unit: string, partyCategory?: number): MaybeSecret<boolean>;
declare function UnitIsHumanPlayer(unit?: string, partyIndex?: number): boolean;
declare function UnitIsInInteractRange(unit: string): boolean;
declare function UnitIsInMyGuild(unit: string): boolean;
declare function UnitIsInteractable(unit?: string): boolean;
declare function UnitIsLieutenant(unit: string): boolean;
declare function UnitIsMercenary(name: string): boolean;
/** Returns whether the unit is considered a minion of a player, such as a pet, totem, or guardian. */
declare function UnitIsMinion(unit: string): boolean;
declare function UnitIsNPCAsPlayer(unit?: string): boolean;
declare function UnitIsOtherPlayersBattlePet(unit?: string): boolean;
declare function UnitIsOtherPlayersPet(unit?: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitIsOwnerOrControllerOfUnit(controllingUnit: string, controlledUnit: string): MaybeSecret<boolean>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitIsPVP(unit: string): MaybeSecret<boolean>;
declare function UnitIsPVPFreeForAll(unit: string): boolean;
declare function UnitIsPVPSanctuary(unit?: string): boolean;
declare function UnitIsPlayer(unit?: string, partyIndex?: number): boolean;
/** Returns true for 'player', 'pet', 'vehicle', or any of 'partyn', 'partypetn', 'raidn', 'raidpetn' */
declare function UnitIsPlayerControlledOrGroupMember(unit: string): boolean;
/** Secret: SecretWhenUnitPossessionRestricted. */
declare function UnitIsPossessed(unit?: string): MaybeSecret<boolean>;
declare function UnitIsQuestBoss(unit: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitIsRaidOfficer(unit?: string): MaybeSecret<boolean>;
declare function UnitIsSameServer(unitName: string): boolean;
declare function UnitIsTapDenied(unit: string): boolean;
declare function UnitIsTrivial(unit: string): boolean;
declare function UnitIsUnconscious(unit: string): boolean;
/** Secret: SecretWhenUnitComparisonRestricted. */
declare function UnitIsUnit(unit1: string, unit2: string): MaybeSecret<boolean>;
declare function UnitIsVisible(unit?: string): boolean;
declare function UnitIsWildBattlePet(unit: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitLeadsAnyGroup(unit: string): MaybeSecret<boolean>;
declare function UnitLevel(name: string): number;
/** Secret: SecretWhenUnitNameIdentityRestricted. */
declare function UnitName(unit: MaybeSecret<string>): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<string>]>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitNameFromGUID(unitGUID: MaybeSecret<string>): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<string>]>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitNameUnmodified(unit: string): LuaMultiReturn<[MaybeSecret<string>, MaybeSecret<string>]>;
declare function UnitNameplateShowsWidgetsOnly(unit: string): boolean;
declare function UnitNumPowerBarTimers(unit: string): number;
declare function UnitOnTaxi(unit: string): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitOwnerGUID(unit: string): MaybeSecret<string>;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitPVPName(unit: string): MaybeSecret<string>;
/** Secret: SecretWhenUnitPowerRestricted. */
declare function UnitPartialPower(unitToken: string, powerType?: Enum.PowerType, unmodified?: boolean): MaybeSecret<number>;
/** Secret: SecretReturns. */
declare function UnitPercentHealthFromGUID(unitGUID: MaybeSecret<string>): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitPhaseReason(unit: string): MaybeSecret<Enum.PhaseReason> | undefined;
declare function UnitPlayerControlled(unit?: string): boolean;
declare function UnitPlayerOrPetInParty(unit?: string, partyIndex?: number): boolean;
declare function UnitPlayerOrPetInRaid(unit?: string, partyIndex?: number): boolean;
declare function UnitPosition(unit: string): LuaMultiReturn<[number, number, number, number]>;
/** Secret: SecretWhenUnitPowerRestricted. */
declare function UnitPower(unitToken: string, powerType?: Enum.PowerType, unmodified?: boolean): MaybeSecret<number>;
declare function UnitPowerBarID(unitToken: string): number;
/** Secret: SecretReturns. */
declare function UnitPowerBarTimerInfo(unit: string, index?: number): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
declare function UnitPowerDisplayMod(powerType: Enum.PowerType): number;
/** Secret: SecretWhenUnitPowerMaxRestricted. */
declare function UnitPowerMax(unitToken: string, powerType?: Enum.PowerType, unmodified?: boolean): MaybeSecret<number>;
/** Result of UnitPowerMax() - UnitPower() Secret: SecretWhenUnitPowerRestricted. */
declare function UnitPowerMissing(unitToken: string, powerType?: Enum.PowerType, unmodified?: boolean): MaybeSecret<number>;
/** Queries the percent of power remaining, optionally evaluating it against a supplied curve. Secret: SecretWhenCurveSecret, SecretWhenUnitPowerRestricted. */
declare function UnitPowerPercent(unitToken: string, powerType?: Enum.PowerType, unmodified?: boolean, curve?: LuaCurveObjectBase): any;
declare function UnitPowerType(unit: string, index?: number): LuaMultiReturn<[Enum.PowerType | undefined, string | undefined, number | undefined, number | undefined, number | undefined]>;
declare function UnitPvpClassification(unit: string): Enum.PvPUnitClassification | undefined;
declare function UnitQuestTrivialLevelRange(unit: string): number;
declare function UnitQuestTrivialLevelRangeScaling(unit: string): number;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitRace(unit: string): LuaMultiReturn<[MaybeSecret<string> | undefined, MaybeSecret<string> | undefined, MaybeSecret<number> | undefined]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitRangedAttackPower(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitRangedDamage(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
declare function UnitReaction(unit: string, target: string): number | undefined;
declare function UnitRealmRelationship(unit: string): number | undefined;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitResistance(unit: string, damageClass: Enum.Damageclass): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
declare function UnitSelectionColor(unit: string, useExtendedColors?: boolean): LuaMultiReturn<[number, number, number, number]>;
declare function UnitSelectionType(unit: string, useExtendedColors?: boolean): number;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitSex(unit: string): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitSexBase(unit: string): MaybeSecret<Enum.UnitSex> | undefined;
declare function UnitShouldDisplayName(unit: string): boolean;
/** If the unit is currently casting a spell, returns whether the target's name should be displayed. Returns false if the unit is not casting a spell or the spell has no target. */
declare function UnitShouldDisplaySpellTargetName(unit: string): boolean;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitSpellHaste(unit: string): MaybeSecret<number>;
/** If the unit is currently casting a spell, returns the class of the spell's target unit. Returns nil if the unit is not casting a spell or the spell has no target. Secret: SecretReturns. */
declare function UnitSpellTargetClass(unit: string): MaybeSecret<string>;
/** If the unit is currently casting a spell, returns the name of the spell's target unit. Returns nil if the unit is not casting a spell or the spell has no target. Secret: SecretReturns. */
declare function UnitSpellTargetName(unit: string): MaybeSecret<string> | undefined;
declare function UnitStagger(unit: string): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitStat(unit: string, index: number): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
declare function UnitSwitchToVehicleSeat(unit: string, virtualSeatIndex: number): void;
declare function UnitTargetsVehicleInRaidUI(unit?: string): boolean;
/** Returns a threat state (0-3; representing none, yellow, orange, red) that indicates how far the provided unit is above the secondmost threat on the provided mob. If the unit is not first on threat, will always return red. Can return nil if the provided mob does not exist. Secret: SecretWhenUnitThreatStateRestricted. */
declare function UnitThreatLeadSituation(unit: string, mobGUID: string): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitThreatValuesRestricted. */
declare function UnitThreatPercentageOfLead(unit: string, mobGUID: string): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitThreatStateRestricted. */
declare function UnitThreatSituation(unit: string, mobGUID?: string): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitTokenFromGUID(unitGUID: MaybeSecret<string>): MaybeSecret<string> | undefined;
declare function UnitTreatAsPlayerForDisplay(unit: string): boolean;
declare function UnitTrialBankedLevels(unit: string): LuaMultiReturn<[number, number, number]>;
declare function UnitTrialXP(unit: string): number;
declare function UnitUsesAmmo(unit: string): boolean;
declare function UnitUsingVehicle(unit: string): boolean;
declare function UnitVehicleSeatCount(unit: string): number;
declare function UnitVehicleSeatInfo(unit: string, virtualSeatIndex: number): LuaMultiReturn<[string | undefined, string | undefined, string | undefined, boolean | undefined, boolean | undefined]>;
declare function UnitVehicleSkin(unit?: string): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function UnitWeaponAttackPower(unit: string): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
declare function UnitWidgetSet(unit: string): number | undefined;
declare function UnitXP(unit: string): number;
declare function UnitXPMax(unit: string): number;
declare function WorldLootObjectExists(unit?: string): boolean;
declare function GetCursorCenterPosition(): LuaMultiReturn<[number, number]>;
declare function GetCursorDelta(): LuaMultiReturn<[number, number]>;
declare function GetCursorPosition(): LuaMultiReturn<[number, number]>;
declare function GetMouseButtonClicked(): string;
declare function GetMouseButtonName(button: string): string;
declare function GetMouseFoci(): ScriptRegion[];
declare function GetStringFromModifiers(modifiers: number): string;
declare function IsAltKeyDown(): boolean;
declare function IsControlKeyDown(): boolean;
declare function IsCursorVisible(): boolean;
declare function IsKeyDown(keyOrMouseName: string, excludeBindingState?: boolean): boolean | undefined;
declare function IsLeftAltKeyDown(): boolean;
declare function IsLeftControlKeyDown(): boolean;
declare function IsLeftMetaKeyDown(): boolean;
declare function IsLeftShiftKeyDown(): boolean;
declare function IsMetaKeyDown(): boolean;
declare function IsModifierKeyDown(): boolean;
declare function IsMouseButtonDown(button?: string): boolean;
declare function IsRightAltKeyDown(): boolean;
declare function IsRightControlKeyDown(): boolean;
declare function IsRightMetaKeyDown(): boolean;
declare function IsRightShiftKeyDown(): boolean;
declare function IsShiftKeyDown(): boolean;
declare function IsUsingGamepad(): boolean;
declare function IsUsingMouse(): boolean;
declare function MakeModifiers(): number;
/** Insecure code can only call this once in response to gamepad input hardware events. */
declare function SetCursorPosition(xPosition: number, yPosition: number): void;
/** Effectively the same as SimulateMouseDown plus SimulateMouseUp and consumes limited input for both. */
declare function SimulateMouseClick(button: string): void;
/** Insecure code can only call this once in response to gamepad input hardware events. */
declare function SimulateMouseDown(button: string): void;
/** Insecure code can only call this once in response to gamepad input hardware events. */
declare function SimulateMouseUp(button: string): void;
/** Insecure code can only call this once in response to gamepad input hardware events. */
declare function SimulateMouseWheel(delta: number): void;
declare function GetDefaultScale(): number;
declare function GetPhysicalScreenSize(): LuaMultiReturn<[number, number]>;
declare function GetScreenDPIScale(): number;
declare function GetScreenHeight(): number;
declare function GetScreenWidth(): number;
declare function CancelPreloadingMovie(movieId: number): void;
declare function GetMovieDownloadProgress(movieId: number): LuaMultiReturn<[boolean, number, number]>;
declare function IsMovieLocal(movieId: number): boolean;
declare function IsMoviePlayable(movieId: number): boolean;
declare function IsMovieReadable(movieId: number): boolean;
declare function PreloadMovie(movieId: number): void;
declare function FlashClientIcon(briefly?: boolean): void;
declare function GetBillingTimeRested(): number;
declare function GetFileIDFromPath(filePath: string): number;
declare function GetFramerate(): number;
declare function IsCpuBound(): boolean | undefined;
declare function PlatformIsHandheld(): boolean;
declare function ReportBug(description: string): void;
declare function ReportSuggestion(description: string): void;
declare function RestartGx(): void;
declare function Screenshot(): void;
declare function UIReload(): void;
declare function UpdateWindow(): void;
declare function ClassicExpansionAtLeast(expansionLevel: number): boolean;
declare function ClassicExpansionAtMost(expansionLevel: number): boolean;
declare function GetClassicExpansionLevel(): number;
declare function ClearCursor(): void;
declare function ClearCursorHoveredItem(): void;
declare function CursorHasItem(): boolean;
declare function CursorHasMacro(): boolean;
declare function CursorHasMoney(): boolean;
declare function CursorHasSpell(): boolean;
declare function DeleteCursorItem(): void;
declare function DropCursorMoney(): void;
declare function EquipCursorItem(slot: number): void;
declare function GetCursorInfo(): void;
declare function GetCursorMoney(): number;
declare function PickupPlayerMoney(amount: number): void;
declare function ResetCursor(): void;
declare function SellCursorItem(): void;
declare function SetCursor(name?: string): boolean;
declare function SetCursorByMode(mode: Enum.Cursormode): boolean;
declare function SetCursorHoveredItem(item: any): void;
declare function SetCursorHoveredItemTradeItem(enabled: boolean): void;
declare function SetCursorVirtualItem(itemInfo: string | number, cursorType: Enum.UICursorType): void;
declare function CanBeRaidTarget(target: string): boolean;
declare function ClearRaidMarker(raidMarkerIndex: number): void;
/** Secret: SecretInChatMessagingLockdown. */
declare function GetNextAvailableRaidTargetMarkerIndex(startIndex: number, reverseSearch?: boolean, wrapSearch?: boolean, treatDeadNonFriendlyAsAvailable?: boolean): MaybeSecret<number>;
/** Secret: SecretReturns. */
declare function GetRaidTargetIndex(target: string): MaybeSecret<number> | undefined;
/** Secret: SecretInChatMessagingLockdown. */
declare function IsRaidMarkerActive(index: number): MaybeSecret<boolean>;
declare function IsRaidMarkerSystemEnabled(): boolean;
declare function PlaceRaidMarker(index: number, token?: string): void;
/** Removes all assigned raid target markers. */
declare function RemoveRaidTargets(): void;
declare function SetRaidTarget(target: string, userIndex: number): void;
declare function GetCurrentTitle(): number;
declare function GetNumTitles(): number;
declare function GetTitleName(titleMaskID: number): LuaMultiReturn<[string, boolean]>;
declare function IsTitleKnown(titleMaskID: number): boolean;
declare function SetCurrentTitle(titleMaskID: number): void;
declare function DestroyTotem(slot: number): void;
declare function GetNumTotemSlots(): number;
declare function GetTotemCannotDismiss(slot: number): boolean | undefined;
declare function GetTotemDuration(slot: number): LuaDurationObject;
/** Secret: SecretWhenTotemSlotSecret. */
declare function GetTotemInfo(slot: number): LuaMultiReturn<[MaybeSecret<boolean> | undefined, MaybeSecret<string> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
/** Secret: SecretWhenTotemSlotSecret. */
declare function GetTotemTimeLeft(slot: number): MaybeSecret<number> | undefined;
declare function TargetTotem(slot: number): void;
declare function SetInWorldUIVisibility(visible: boolean): void;
declare function SetUIVisibility(visible: boolean): void;
declare function GetAddOnCPUUsage(name: string | number): number;
declare function GetAddOnMemoryUsage(name: string | number): number;
declare function GetEventCPUUsage(): LuaMultiReturn<[number, number]>;
declare function GetFrameCPUUsage(frame: Frame, includeChildren?: boolean): LuaMultiReturn<[number, number]>;
declare function GetFunctionCPUUsage(): LuaMultiReturn<[number, number]>;
declare function GetScriptCPUUsage(): number;
declare function ResetCPUUsage(): void;
declare function UpdateAddOnCPUUsage(): void;
declare function UpdateAddOnMemoryUsage(): void;
declare function ClearOutage(): void;
declare function OutageDetected(): void;
declare function CancelLogout(): void;
declare function ForceLogout(): void;
declare function ForceQuit(): void;
declare function GetNativeRealmID(): number;
declare function GetNetIpTypes(): any;
declare function GetNetStats(): LuaMultiReturn<[number, number, number]>;
declare function GetProtocolTypes(): any;
declare function GetRealmID(): number;
declare function GetRealmName(): string;
declare function IsOnTournamentRealm(): boolean;
declare function Logout(): void;
declare function Quit(): void;
declare function SelectedRealmName(): string;
/** If true, UnitGetAvailableRoles results should be treated as suggested role, not hard limits on what role the current player can display as. */
declare function AreClassRolesSoftSuggestions(): boolean;
declare function CanShowSetRoleButton(): boolean;
declare function InitiateRolePoll(): boolean;
/** Secret: SecretWhenUnitIdentityRestricted. */
declare function UnitGetAvailableRoles(unit: string): LuaMultiReturn<[MaybeSecret<boolean> | undefined, MaybeSecret<boolean> | undefined, MaybeSecret<boolean> | undefined]>;
declare function UnitSetRole(unit: string, roleStr?: string): boolean;
declare function UnitSetRoleEnum(unit: string, role?: Enum.LFGRole): boolean;
declare function CanChangePlayerDifficulty(): LuaMultiReturn<[boolean | undefined, boolean | undefined]>;
declare function CanMapChangeDifficulty(mapID?: number): boolean;
declare function CanShowResetInstances(): boolean;
declare function GetBaseDifficultyID(difficultyID: number): number;
declare function GetDifficultyInfo(difficultyID: number): LuaMultiReturn<[string, string, boolean, boolean, boolean, boolean, number | undefined, boolean, number | undefined, number | undefined, boolean]>;
declare function GetDungeonDifficultyID(): number;
declare function GetInstanceBootTimeRemaining(): number;
declare function GetInstanceInfo(): LuaMultiReturn<[string, string, number, string, number, number, boolean | undefined, number, number, number | undefined, boolean]>;
declare function GetInstanceLockTimeRemaining(): LuaMultiReturn<[number, boolean, number, number]>;
declare function GetInstanceLockTimeRemainingEncounter(encounterIndex: number): LuaMultiReturn<[string, string, boolean, boolean]>;
declare function GetLegacyRaidDifficultyID(): number | undefined;
declare function GetRaidDifficultyID(): number | undefined;
declare function IsInInstance(): LuaMultiReturn<[boolean, string]>;
declare function IsLegacyDifficulty(difficultyID: number): boolean | undefined;
declare function ResetInstances(): void;
declare function SetDungeonDifficultyID(difficultyID: number): void;
declare function SetLegacyRaidDifficultyID(difficultyID: number, force?: boolean): void;
declare function SetRaidDifficultyID(difficultyID: number, force?: boolean): void;
declare function CinematicFinished(movieType: Enum.CinematicType, userCanceled?: boolean, didError?: boolean): void;
declare function CinematicStarted(movieType: Enum.CinematicType, movieID: number, canCancel?: boolean): void;
declare function GetCurrentCinematicSummary(): string;
declare function InCinematic(): boolean;
declare function MouseOverrideCinematicDisable(doOverride?: boolean): void;
declare function OpeningCinematic(): void;
declare function StopCinematic(): void;
declare function GetBuildInfo(): LuaMultiReturn<[string, string, string, number, string, string]>;
declare function GetBuildOption(name: string): boolean | undefined;
declare function Is64BitClient(): boolean;
declare function IsBetaBuild(): boolean;
declare function IsDebugBuild(): boolean;
declare function IsLinuxClient(): boolean;
declare function IsMacClient(): boolean;
declare function IsPublicBuild(): boolean;
/** Reflects the state of the OnlyBetaAndPTR TOC directive */
declare function IsPublicTestClient(): boolean;
declare function IsTestBuild(): boolean;
declare function IsWindowsClient(): boolean;
declare function SupportsClipCursor(): boolean;
declare function AcceptAreaSpiritHeal(): void;
declare function AcceptGuild(): void;
declare function AcceptResurrect(): void;
declare function Ambiguate(fullName: MaybeSecret<string>, context: string): string;
declare function AutoEquipCursorItem(): void;
declare function BeginTrade(): void;
declare function CanDualWield(): boolean;
declare function CanInspect(targetGUID: string): boolean;
declare function CanLootUnit(targetUnit: string): LuaMultiReturn<[boolean | undefined, boolean | undefined]>;
declare function CanPortGraveyard(): boolean;
declare function CancelAreaSpiritHeal(): void;
declare function CancelPendingEquip(index: number): void;
declare function CancelTrade(): void;
declare function CheckInteractDistance(unitGUID: string, distIndex: number): boolean;
declare function CheckTalentMasterDist(): boolean;
declare function ClearPendingBindConversionItem(): void;
declare function ConfirmTalentWipe(): void;
declare function ConvertItemToBindToAccount(): void;
declare function DeclineGuild(): void;
declare function DeclineResurrect(): void;
declare function Dismount(): void;
declare function EquipPendingItem(index: number): void;
declare function FollowUnit(name?: string, exactMatch?: boolean): void;
declare function GetAllowLowLevelRaid(): boolean;
declare function GetAllowRecentAlliesSeeLocation(): boolean;
declare function GetAreaSpiritHealerTime(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetArmorPenetration(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetAttackPowerForStat(stat: number, value: number): MaybeSecret<number>;
declare function GetAutoDeclineGuildInvites(): boolean;
declare function GetAutoDeclineNeighborhoodInvites(): boolean;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetAvoidance(): MaybeSecret<number>;
declare function GetBindLocation(): string;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetBlockChance(): MaybeSecret<number>;
declare function GetCemeteryPreference(): number;
declare function GetCollapsingStarCost(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetCombatRating(ratingIndex: number): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetCombatRatingBonus(ratingIndex: number): MaybeSecret<number> | undefined;
declare function GetCombatRatingBonusForCombatRatingValue(ratingIndex: number, value: number): number | undefined;
declare function GetCorpseRecoveryDelay(): number;
declare function GetCorruption(): number;
declare function GetCorruptionResistance(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetCritChance(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetCritChanceFromStat(stat: number, value: number): MaybeSecret<number>;
declare function GetCritChanceProvidesParryEffect(): boolean;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetDodgeChance(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetDodgeChanceFromAttribute(): MaybeSecret<number>;
declare function GetEvictionTimeRemaining(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetExpertise(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetExpertisePercent(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
/** If no playerWeaponSkill value is provided, uses the skill value for the player's main hand weapon/shapeshift form. Secret: SecretWhenUnitStatsRestricted. */
declare function GetGlancingBlowChance(playerWeaponSkill: number | undefined, targetDefenseSkill: number): MaybeSecret<number>;
/** If no playerWeaponSkill value is provided, uses the skill value for the player's main hand weapon/shapeshift form. Secret: SecretWhenUnitStatsRestricted. */
declare function GetGlancingBlowPenalty(playerWeaponSkill: number | undefined, targetDefenseSkill: number): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetHaste(): MaybeSecret<number>;
declare function GetHealthRegen(): LuaMultiReturn<[number, number]>;
declare function GetHealthRegenFromSpirit(): LuaMultiReturn<[number, number]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetHitModifier(): MaybeSecret<number>;
declare function GetJailersTowerLevel(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetLifesteal(): MaybeSecret<number>;
declare function GetLootSpecialization(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetManaRegen(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
declare function GetManaRegenFromSpirit(): LuaMultiReturn<[number, number]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetMastery(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetMasteryEffect(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
declare function GetMaxPlayerLevel(): number;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetMeleeHaste(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetModResilienceDamageReduction(): MaybeSecret<number>;
declare function GetMoney(): number;
declare function GetNormalizedRealmName(): string;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetOffhandHitModifier(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetOverrideAPBySpellPower(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetOverrideSpellPowerByAP(): MaybeSecret<number>;
declare function GetPVPDesired(): boolean;
declare function GetPVPGearStatRules(): boolean;
declare function GetPVPLifetimeStats(): LuaMultiReturn<[number, Enum.PvPRanks]>;
declare function GetPVPSessionStats(): LuaMultiReturn<[number, number]>;
declare function GetPVPTimer(): number;
declare function GetPVPYesterdayStats(): LuaMultiReturn<[number, number]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetParryChance(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetParryChanceFromAttribute(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPetCritChance(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPetDodgeChance(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPetHitChanceModifier(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPetMeleeHaste(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPetSpellBonusDamage(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPetSpellHitChanceModifier(): MaybeSecret<number>;
declare function GetPlayerFacing(): number | undefined;
declare function GetPlayerInfoByGUID(guid: MaybeSecret<string>): LuaMultiReturn<[string | undefined, string | undefined, string | undefined, string | undefined, number | undefined, string | undefined, string | undefined, number | undefined]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPowerRegen(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPowerRegenForPowerType(powerType: number): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPvpPowerDamage(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetPvpPowerHealing(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetRangedAttackPowerForStat(stat: number, value: number): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetRangedCritChance(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetRangedHaste(): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>]>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetRangedHitModifier(): MaybeSecret<number>;
declare function GetReleaseTimeRemaining(): number;
declare function GetResSicknessDuration(): string | undefined;
declare function GetRestState(): LuaMultiReturn<[number | undefined, string | undefined, number | undefined]>;
declare function GetRestrictedAccountData(): LuaMultiReturn<[number, number, number]>;
declare function GetRuneCooldown(runeIndex: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
declare function GetRuneCount(runeIndex: number): number | undefined;
declare function GetSheathState(): number | undefined;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetShieldBlock(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpeed(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpellBonusDamage(school: number): MaybeSecret<number> | undefined;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpellBonusHealing(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpellCritChance(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpellCritChanceFromStat(stat: number, value: number): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpellHitModifier(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSpellPenetration(): MaybeSecret<number>;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetSturdiness(): MaybeSecret<number>;
declare function GetTaxiBenchmarkMode(): boolean;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function GetVersatilityBonus(combatRating: number): MaybeSecret<number>;
declare function GetXPExhaustion(): number | undefined;
declare function HasAPEffectsSpellPower(): boolean;
declare function HasDualWieldPenalty(): boolean;
declare function HasFullControl(): boolean;
declare function HasIgnoreDualWieldWeapon(): boolean;
declare function HasKey(): boolean;
declare function HasNoReleaseAura(): LuaMultiReturn<[boolean, number, boolean]>;
declare function HasSPEffectsAttackPower(): boolean;
declare function InitiateTrade(guid: string): void;
declare function IsAccountSecured(): boolean;
declare function IsAdvancedFlyableArea(): boolean;
declare function IsCemeterySelectionAvailable(): boolean;
declare function IsCharacterNewlyBoosted(): boolean;
declare function IsDrivableArea(): boolean;
declare function IsDualWielding(): boolean;
declare function IsFlyableArea(): boolean;
declare function IsGuildLeader(): boolean;
declare function IsInGuild(): boolean;
declare function IsInJailersTower(): boolean;
declare function IsIndoors(): boolean;
declare function IsInsane(): boolean;
declare function IsItemPreferredArmorType(itemLocation: any): boolean;
declare function IsJailersTowerLayerTimeLocked(layerLevel: number): string;
declare function IsLoggedIn(): boolean;
declare function IsMounted(): boolean;
declare function IsOnGroundFloorInJailersTower(): boolean;
declare function IsOutOfBounds(): boolean;
declare function IsOutdoors(): boolean;
declare function IsPVPTimerRunning(): boolean;
declare function IsPlayerInWorld(): boolean;
declare function IsPlayerMoving(): boolean;
declare function IsRangedWeapon(): boolean;
declare function IsResting(): boolean;
declare function IsRestrictedAccount(): boolean;
declare function IsStealthed(): boolean;
declare function IsXPUserDisabled(): boolean;
declare function NoPlayTime(): boolean | undefined;
declare function NotifyInspect(targetGUID: string): void;
declare function PartialPlayTime(): boolean | undefined;
declare function PlayerCanTeleport(): boolean;
/** Secret: SecretWhenUnitStatsRestricted. */
declare function PlayerEffectiveAttackPower(): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
declare function PlayerGetTimerunningSeasonID(): number | undefined;
declare function PlayerIsInCombat(): boolean;
declare function PlayerIsTimerunning(): boolean;
declare function PortGraveyard(): void;
declare function RandomRoll(min: number, max: number): void;
declare function ReagentsFromBankAllowed(): boolean;
declare function RepopMe(): void;
declare function RequestTimePlayed(): void;
declare function RespondInstanceLock(acceptLock: boolean): void;
declare function ResurrectGetOfferer(): string;
declare function ResurrectHasSickness(): boolean;
declare function ResurrectHasTimer(): boolean;
declare function RetrieveCorpse(): void;
declare function SetAllowLowLevelRaid(allow?: boolean): void;
declare function SetAllowRecentAlliesSeeLocation(allowRecentAlliesSeeLocation: boolean): void;
declare function SetAutoDeclineGuildInvites(allow?: boolean): void;
declare function SetAutoDeclineNeighborhoodInvites(allow?: boolean): void;
declare function SetCemeteryPreference(cemetaryID: number): void;
declare function SetLootSpecialization(specializationID: number): void;
declare function SetTaxiBenchmarkMode(enable?: boolean): void;
declare function ShouldDisplayRaidRolesInSocialFrame(): boolean;
declare function ShouldDisplayStoryModeTooltipInSocialFrame(): boolean;
declare function ShouldShowIslandsWeeklyPOI(): boolean;
declare function ShouldShowSpecialSplashScreen(): boolean;
declare function ShowCloak(show: boolean): void;
declare function ShowHelm(show: boolean): void;
declare function ShowingCloak(): boolean;
declare function ShowingHelm(): boolean;
declare function SitStandOrDescendStart(): void;
declare function SplashFrameCanBeShown(): boolean;
declare function StartAttack(name?: string, exactMatch?: boolean): void;
declare function StopAttack(): void;
declare function Stuck(): void;
declare function TimeoutResurrect(): void;
declare function ToggleSelfHighlight(): boolean;
declare function ToggleSheath(): void;
declare function ToggleSit(): void;
declare function GetMirrorTimerInfo(timerIndex: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, string | undefined, number | undefined]>;
declare function GetMirrorTimerProgress(timerName: string): number | undefined;
declare namespace C_AccountInfo {
  function GetIDFromBattleNetAccountGUID(battleNetAccountGUID: string): number;
  function IsGUIDBattleNetAccountType(guid: string): boolean;
  function IsGUIDRelatedToLocalAccount(guid: string): boolean;
}
declare namespace C_AccountStore {
  function BeginPurchase(itemID: number): boolean;
  function GetCategories(storeFrontID: number): number[];
  function GetCategoryInfo(categoryID: number): WoW.AccountStoreCategoryInfo;
  function GetCategoryItems(categoryID: number): number[];
  function GetCurrencyAvailable(currencyID: number): number;
  function GetCurrencyIDForStore(storeFrontID: number): number | undefined;
  function GetCurrencyInfo(currencyID: number): WoW.AccountStoreCurrencyInfo;
  function GetItemInfo(itemID: number): WoW.AccountStoreItemInfo | undefined;
  function GetStoreFrontState(storeFrontID: number): any;
  function RefundItem(itemID: number): boolean;
  function RequestStoreFrontInfoUpdate(storeFrontID: number): void;
}
declare namespace C_AchievementInfo {
  function AreGuildAchievementsEnabled(): boolean;
  function GetRewardItemID(achievementID: number): number | undefined;
  function GetSupercedingAchievements(achievementID: number): number[];
  function IsGuildAchievement(achievementId: number): boolean;
  function IsValidAchievement(achievementId: number): boolean;
  function SetPortraitTexture(textureObject: Texture): void;
}
declare namespace C_AchievementTelemetry {
  function LinkAchievementInClub(achievementID: number): void;
  function LinkAchievementInWhisper(achievementID: number): void;
  function ShowAchievements(): void;
}
declare namespace C_ActionBar {
  /** Used in conjunction with ActionRangeCheckUpdate to inform the UI when an action goes in or out of range with its current target. */
  function EnableActionRangeCheck(actionID: number, enable: boolean): void;
  /** Returns the list of action bar slots that contain the Assisted Combat action spell. */
  function FindAssistedCombatActionButtons(setToSearch?: Enum.ActionBarSet): number[] | undefined;
  function FindFlyoutActionButtons(flyoutID: number, setToSearch?: Enum.ActionBarSet): number[] | undefined;
  function FindPetActionButtons(petActionID: number, setToSearch?: Enum.ActionBarSet): number[] | undefined;
  /** Returns the list of action bar slots that contain a specified spell. */
  function FindSpellActionButtons(spellID: MaybeSecret<string | number>, setToSearch?: Enum.ActionBarSet): number[] | undefined;
  /** Force updates some internals for an action button slot. */
  function ForceUpdateAction(slotID: number, suppressEvents?: boolean): void;
  function GetActionAutocast(actionID: number): LuaMultiReturn<[boolean, boolean]>;
  function GetActionBarPage(): number;
  /** Returns a duration object describing the active recharge time for an action. */
  function GetActionChargeDuration(actionID: number): LuaDurationObject;
  /** Secret: SecretWhenCooldownsRestricted. */
  function GetActionCharges(actionID: number): MaybeSecret<WoW.SpellChargeInfo>;
  /** Secret: SecretWhenCooldownsRestricted. */
  function GetActionCooldown(actionID: number): MaybeSecret<WoW.SpellCooldownInfo>;
  /** Returns a duration object describing the active cooldown duration for an action. */
  function GetActionCooldownDuration(actionID: number, ignoreGCD?: boolean): LuaDurationObject;
  /** Depending on the action type, return a string that is either the use count or number of charges. If value is beyond the display count parameter, returns the replacementString (defaults to '*'). Secret: SecretWhenCooldownsRestricted. */
  function GetActionDisplayCount(actionID: number, maxDisplayCount?: number, replacementString?: string): MaybeSecret<string>;
  /** Returns a duration object describing the active loss of control cooldown duration for an action. */
  function GetActionLossOfControlCooldownDuration(actionID: number): LuaDurationObject;
  /** Secret: SecretWhenCooldownsRestricted. */
  function GetActionLossOfControlCooldownInfo(actionID: number): MaybeSecret<WoW.SpellLossOfControlInfo>;
  function GetActionText(actionID: number): string | undefined;
  function GetActionTexture(actionID: number): number;
  /** Secret: SecretWhenCooldownsRestricted. */
  function GetActionUseCount(actionID: number): MaybeSecret<number>;
  function GetBonusBarIndex(): number;
  function GetBonusBarIndexForSlot(slotID: number): number | undefined;
  function GetBonusBarOffset(): number;
  function GetExtraBarIndex(): number;
  function GetItemActionOnEquipSpellID(actionID: number): number | undefined;
  function GetMultiCastBarIndex(): number;
  function GetOverrideBarIndex(): number;
  function GetOverrideBarSkin(): number | undefined;
  function GetPetActionPetBarIndices(petActionID: number, setToSearch?: Enum.ActionBarSet): number[] | undefined;
  function GetProfessionQuality(actionID: number): number | undefined;
  function GetProfessionQualityInfo(actionID: number): WoW.CraftingQualityInfo | undefined;
  function GetSpell(actionID: number): number;
  function GetTempShapeshiftBarIndex(): number;
  function GetVehicleBarIndex(): number;
  /** Returns true if an actionbar slot is populated with an action. */
  function HasAction(actionID: number): boolean;
  function HasAssistedCombatActionButtons(setToSearch?: Enum.ActionBarSet): boolean;
  function HasBonusActionBar(): boolean;
  function HasExtraActionBar(): boolean;
  function HasFlyoutActionButtons(flyoutID: number, setToSearch?: Enum.ActionBarSet): boolean;
  function HasOverrideActionBar(): boolean;
  function HasPetActionButtons(petActionID: number, setToSearch?: Enum.ActionBarSet): boolean;
  function HasPetActionPetBarIndices(petActionID: number, setToSearch?: Enum.ActionBarSet): boolean;
  function HasRangeRequirements(actionID: number): boolean;
  function HasSpellActionButtons(spellID: MaybeSecret<string | number>, setToSearch?: Enum.ActionBarSet): boolean;
  function HasTempShapeshiftActionBar(): boolean;
  function HasVehicleActionBar(): boolean;
  function IsActionInRange(actionID: number, target?: string): boolean | undefined;
  /** Returns whether the given action button contains the Assisted Combat action spell. */
  function IsAssistedCombatAction(slotID: number): boolean;
  function IsAttackAction(actionID: number): boolean;
  function IsAutoCastPetAction(slotID: number): boolean;
  function IsAutoRepeatAction(actionID: number): boolean;
  function IsConsumableAction(actionID: number): boolean;
  function IsCurrentAction(actionID: number): boolean;
  function IsEnabledAutoCastPetAction(slotID: number): boolean;
  function IsEquippedAction(actionID: number): boolean;
  function IsEquippedGearOutfitAction(slotID: number): boolean;
  function IsHarmfulAction(actionID: number, useNeutral: boolean): boolean;
  function IsHelpfulAction(actionID: number, useNeutral: boolean): boolean;
  function IsHighestSpellRank(spellID: string | number): boolean;
  /** Returns whether the given action button contains a spell that can interrupt spellcasting. */
  function IsInterruptAction(slotID: number): boolean;
  function IsItemAction(actionID: number): boolean;
  /** Returns whether the given action button contains a macro with an explicit #showtooltip directive. */
  function IsMacroActionWithShowTooltip(actionID: number): boolean;
  function IsOnBarOrSpecialBar(spellID: MaybeSecret<string | number>, setToSearch?: Enum.ActionBarSet): boolean;
  function IsPossessBarVisible(): boolean;
  function IsStackableAction(actionID: number): boolean;
  function IsUsableAction(actionID: number): LuaMultiReturn<[boolean, boolean]>;
  function PutActionInSlot(slotID: number): void;
  function RegisterActionUIButton(checkboxFrame: any, actionID: number, cooldownFrame: any): void;
  function SetActionBarPage(pageIndex: number): void;
  function ShouldOverrideBarShowHealthBar(): boolean;
  function ShouldOverrideBarShowManaBar(): boolean;
  function ShouldShowKeyring(): boolean;
  function ToggleAutoCastPetAction(slotID: number): void;
  function UnregisterActionUIButton(checkboxFrame: any): void;
  function UsesActionText(actionID: number): boolean;
}
declare namespace C_AddOnProfiler {
  /** Adds a measured event to any ongoing measured calls. If no such calls are currently taking place, this function does nothing. */
  function AddMeasuredCallEvent(name: string): void;
  /** Internal API for telemetry. */
  function AddPerformanceMessageShown(msg: WoW.AddOnPerformanceMessage): void;
  /** Optimized check for determining if AddOns are severely impacting UI performance. */
  function CheckForPerformanceMessage(): WoW.AddOnPerformanceMessage | undefined;
  /** Gets an AddOn profiler value - all times returned are in milliseconds. */
  function GetAddOnMetric(name: string, metric: Enum.AddOnProfilerMetric): number;
  /** Overall profiling data for the entire application (not just the UI) */
  function GetApplicationMetric(metric: Enum.AddOnProfilerMetric): number;
  /** Overall profiling data for all addons */
  function GetOverallMetric(metric: Enum.AddOnProfilerMetric): number;
  /** Returns the number of profiling clock ticks that occur within a single real-time second. */
  function GetTicksPerSecond(): number;
  /** Gets top K AddOns for a given metric. */
  function GetTopKAddOnsForMetric(metric: Enum.AddOnProfilerMetric, k: number): WoW.AddOnProfilerResult[];
  /** AddOn profiler will be enabled for all users, but this will return false if it ever isn't */
  function IsEnabled(): boolean;
  /** Performs a profiled measurement of a single function call with any supplied arguments. */
  function MeasureCall(func: any, ...rest: any[]): LuaMultiReturn<[WoW.AddOnProfilerCallResults, any]>;
}
declare namespace C_AddOns {
  function DisableAddOn(name: string | number, character?: string): void;
  function DisableAllAddOns(character?: string): void;
  function DoesAddOnExist(name: string | number): boolean;
  function DoesAddOnHaveLoadError(name: string | number): boolean;
  function EnableAddOn(name: string | number, character?: string): void;
  function EnableAllAddOns(character?: string): void;
  function GetAddOnDependencies(name: string | number): string;
  function GetAddOnEnableState(name: string | number, character?: string): Enum.AddOnEnableState;
  function GetAddOnInfo(name: string | number): LuaMultiReturn<[string, string, string, boolean, string, string]>;
  function GetAddOnInterfaceVersion(name: string | number): number;
  /** Returns the addon table (passed as the second argument of ... to files) for any addon that opts in through setting AllowAddOnTableAccess: 1 in the toc file. Insecure code cannot query addon tables from Blizzard addons. */
  function GetAddOnLocalTable(name: string | number): any;
  function GetAddOnMetadata(name: string | number, variable: string): string;
  function GetAddOnName(index: string | number): string;
  function GetAddOnNotes(name: string | number): string;
  function GetAddOnOptionalDependencies(name: string | number): string;
  function GetAddOnSecurity(name: string | number): Enum.AddOnSecurityStatus;
  function GetAddOnTitle(name: string | number): string;
  function GetNumAddOns(): number;
  function GetScriptsDisallowedForBeta(): boolean;
  function IsAddOnDefaultEnabled(name: string | number): boolean;
  function IsAddOnLoadOnDemand(name: string | number): boolean;
  function IsAddOnLoadable(name: string | number, character?: string, demandLoaded?: boolean): LuaMultiReturn<[boolean, string]>;
  function IsAddOnLoaded(name: string | number): LuaMultiReturn<[boolean, boolean]>;
  function IsAddonVersionCheckEnabled(): boolean;
  function LoadAddOn(name: string | number): LuaMultiReturn<[boolean | undefined, string | undefined]>;
  function ResetAddOns(): void;
  function ResetDisabledAddOns(): void;
  function SaveAddOns(): void;
  function SetAddonVersionCheck(enabled: boolean): void;
}
declare namespace C_AdventureMap {
  function GetAdventureMapTextureKit(): string;
  function GetNumMapInsets(): number;
  function GetNumQuestOffers(): number;
  function GetNumZoneChoices(): number;
  function GetQuestPortraitInfo(questID: number): WoW.AdventureMapQuestPortraitInfo | undefined;
}
declare namespace C_AlliedRaces {
  function GetAllRacialAbilitiesFromID(raceID: number): WoW.AlliedRaceRacialAbility[] | undefined;
  function GetRaceInfoByID(raceID: number): WoW.AlliedRaceInfo | undefined;
}
declare namespace C_AnimaDiversion {
  function CloseUI(): void;
  function GetAnimaDiversionNodes(): WoW.AnimaDiversionNodeInfo[] | undefined;
  function GetOriginPosition(): any | undefined;
  function GetReinforceProgress(): number;
  function GetTextureKit(): string;
  function OpenAnimaDiversionUI(): void;
  function SelectAnimaNode(talentID: number, temporary: boolean): void;
}
declare namespace C_ArdenwealdGardening {
  function GetGardenData(): WoW.ArdenwealdGardenData;
  function IsGardenAccessible(): boolean;
}
declare namespace C_AreaPoiInfo {
  function GetAreaPOIForMap(uiMapID: number): number[];
  function GetAreaPOIInfo(uiMapID: number | undefined, areaPoiID: number): WoW.AreaPOIInfo | undefined;
  /** Returns the number of seconds until the POI expires. */
  function GetAreaPOISecondsLeft(areaPoiID: number): number | undefined;
  /** Returns all area POIInfos flagged as delves for the given map. */
  function GetDelvesForMap(uiMapID: number): number[];
  /** Returns all area POIInfos flagged as dragonriding races for the given map. */
  function GetDragonridingRacesForMap(uiMapID: number): number[];
  /** Returns all area POIInfos flagged as events for the given map. */
  function GetEventsForMap(uiMapID: number): number[];
  /** Returns all area POIInfos flagged as quest hubs for the given map. */
  function GetQuestHubsForMap(uiMapID: number): number[];
  /** This statically determines if the POI is timed, GetAreaPOITimeLeft retrieves the value from the server and may return nothing for long intervals */
  function IsAreaPOITimed(areaPoiID: number): LuaMultiReturn<[boolean, boolean | undefined]>;
}
declare namespace C_ArtifactUI {
  function AddPower(powerID: number): boolean;
  function ApplyCursorRelicToSlot(relicSlotIndex: number): void;
  function CanApplyArtifactRelic(relicItemID: number, onlyUnlocked: boolean): boolean;
  function CanApplyCursorRelicToSlot(relicSlotIndex: number): boolean;
  function CanApplyRelicItemIDToEquippedArtifactSlot(relicItemID: number, relicSlotIndex: number): boolean;
  function CanApplyRelicItemIDToSlot(relicItemID: number, relicSlotIndex: number): boolean;
  function CheckRespecNPC(): boolean;
  function Clear(): void;
  function ClearForgeCamera(): void;
  function ConfirmRespec(): void;
  function DoesEquippedArtifactHaveAnyRelicsSlotted(): boolean;
  function GetAppearanceInfo(appearanceSetIndex: number, appearanceIndex: number): LuaMultiReturn<[number | undefined, string | undefined, number | undefined, boolean | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetAppearanceInfoByID(artifactAppearanceID: number): LuaMultiReturn<[number | undefined, number | undefined, string | undefined, number | undefined, boolean | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetAppearanceSetInfo(appearanceSetIndex: number): LuaMultiReturn<[number | undefined, string | undefined, string | undefined, number | undefined]>;
  function GetArtifactArtInfo(): WoW.ArtifactArtInfo | undefined;
  function GetArtifactInfo(): LuaMultiReturn<[number | undefined, number | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined, any | undefined]>;
  function GetArtifactItemID(): number | undefined;
  function GetArtifactTier(): any | undefined;
  function GetArtifactXPRewardTargetInfo(artifactCategoryID: number): LuaMultiReturn<[string | undefined, number | undefined]>;
  function GetCostForPointAtRank(rank: number, tier: any): number;
  function GetEquippedArtifactArtInfo(): WoW.ArtifactArtInfo | undefined;
  function GetEquippedArtifactInfo(): LuaMultiReturn<[number | undefined, number | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined, any | undefined]>;
  function GetEquippedArtifactItemID(): number | undefined;
  function GetEquippedArtifactNumRelicSlots(onlyUnlocked?: boolean): number;
  function GetEquippedArtifactRelicInfo(relicSlotIndex: number): LuaMultiReturn<[string | undefined, number | undefined, string | undefined, string | undefined]>;
  function GetEquippedRelicLockedReason(relicSlotIndex: number): string | undefined;
  function GetForgeRotation(): LuaMultiReturn<[number, number, number]>;
  function GetItemLevelIncreaseProvidedByRelic(itemLinkOrID: string | number): number | undefined;
  function GetMetaPowerInfo(): LuaMultiReturn<[number, number, number]>;
  function GetNumAppearanceSets(): number;
  function GetNumObtainedArtifacts(): number;
  function GetNumRelicSlots(onlyUnlocked?: boolean): number;
  function GetPointsRemaining(): number;
  function GetPowerHyperlink(powerID: number): string;
  function GetPowerInfo(powerID: number): WoW.ArtifactPowerInfo | undefined;
  function GetPowerLinks(powerID: number): number[];
  function GetPowers(): number[] | undefined;
  function GetPowersAffectedByRelic(relicSlotIndex: number): number;
  function GetPowersAffectedByRelicItemLink(relicItemInfo: string | number): number;
  function GetPreviewAppearance(): number | undefined;
  function GetRelicInfo(relicSlotIndex: number): LuaMultiReturn<[string | undefined, number | undefined, string | undefined, string | undefined]>;
  function GetRelicInfoByItemID(itemID: number): LuaMultiReturn<[string | undefined, number | undefined, string | undefined, string | undefined]>;
  function GetRelicLockedReason(relicSlotIndex: number): string | undefined;
  function GetRelicSlotType(relicSlotIndex: number): string | undefined;
  function GetRespecArtifactArtInfo(): WoW.ArtifactArtInfo | undefined;
  function GetRespecArtifactInfo(): LuaMultiReturn<[number | undefined, number | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined, any | undefined]>;
  function GetRespecCost(): number;
  function GetTotalPowerCost(startingTrait: number, numTraits: number, artifactTier: any): number | undefined;
  function GetTotalPurchasedRanks(): number;
  function IsArtifactDisabled(): boolean;
  function IsArtifactItem(itemLocation: any): boolean;
  function IsAtForge(): boolean;
  function IsEquippedArtifactDisabled(): boolean;
  function IsEquippedArtifactMaxed(): boolean;
  function IsMaxedByRulesOrEffect(): boolean;
  function IsPowerKnown(powerID: number): boolean;
  function IsViewedArtifactEquipped(): boolean;
  function SetAppearance(artifactAppearanceID: number): void;
  function SetForgeCamera(): void;
  function SetForgeRotation(forgeRotationX: number, forgeRotationY: number, forgeRotationZ: number): void;
  /** Call without an argument to clear the preview. */
  function SetPreviewAppearance(artifactAppearanceID?: number): void;
  function ShouldSuppressForgeRotation(): boolean;
}
declare namespace C_AssistedCombat {
  function GetActionSpell(): number | undefined;
  function GetNextCastSpell(checkForVisibleButton?: boolean): number | undefined;
  function GetRotationSpells(): number[];
  function IsAvailable(): LuaMultiReturn<[boolean, string]>;
}
declare namespace C_AuctionHouse {
  function CalculateCommodityDeposit(itemID: number, duration: number, quantity: number): number | undefined;
  function CalculateItemDeposit(item: any, duration: number, quantity: number): number | undefined;
  function CanCancelAuction(ownedAuctionID: number): boolean;
  function CancelAuction(ownedAuctionID: number): void;
  function CancelCommoditiesPurchase(): void;
  function CancelSell(): void;
  function CloseAuctionHouse(): void;
  function ConfirmCommoditiesPurchase(itemID: number, quantity: number): void;
  function ConfirmPostCommodity(item: any, duration: number, quantity: number, unitPrice: number): void;
  function ConfirmPostItem(item: any, duration: number, quantity: number, bid?: number, buyout?: number): void;
  function FavoritesAreAvailable(): boolean;
  function GetAuctionInfoByID(auctionID: number): WoW.AuctionInfo | undefined;
  function GetAuctionItemSubClasses(classID: number): number[];
  function GetAvailablePostCount(item: any): number;
  function GetBidInfo(bidIndex: number): WoW.BidInfo | undefined;
  function GetBidType(bidTypeIndex: number): WoW.ItemKey | undefined;
  function GetBids(): WoW.BidInfo[];
  function GetBrowseResults(): WoW.BrowseResultInfo[];
  function GetCancelCost(ownedAuctionID: number): number;
  function GetCommoditySearchResultInfo(itemID: number, commoditySearchResultIndex: number): WoW.CommoditySearchResultInfo | undefined;
  function GetCommoditySearchResultsQuantity(itemID: number): number;
  function GetExtraBrowseInfo(itemKey: WoW.ItemKey): number | undefined;
  function GetFilterGroups(): WoW.AuctionHouseFilterGroup[];
  function GetItemCommodityStatus(item: any): Enum.ItemCommodityStatus;
  function GetItemKeyFromItem(item: any): WoW.ItemKey;
  function GetItemKeyInfo(itemKey: WoW.ItemKey, restrictQualityToFilter?: boolean): WoW.ItemKeyInfo | undefined;
  function GetItemKeyRequiredLevel(itemKey: WoW.ItemKey): number | undefined;
  /** Returns a link for an item in this key's results with player-applied enchants, gems and reforges stripped */
  function GetItemKeySampleLink(itemKey: WoW.ItemKey): string | undefined;
  function GetItemSearchResultInfo(itemKey: WoW.ItemKey, itemSearchResultIndex: number): WoW.ItemSearchResultInfo | undefined;
  function GetItemSearchResultsQuantity(itemKey: WoW.ItemKey): number;
  function GetMaxBidItemBid(): number | undefined;
  function GetMaxBidItemBuyout(): number | undefined;
  function GetMaxCommoditySearchResultPrice(itemID: number): number | undefined;
  function GetMaxItemSearchResultBid(itemKey: WoW.ItemKey): number | undefined;
  function GetMaxItemSearchResultBuyout(itemKey: WoW.ItemKey): number | undefined;
  function GetMaxOwnedAuctionBid(): number | undefined;
  function GetMaxOwnedAuctionBuyout(): number | undefined;
  function GetNumBidTypes(): number;
  function GetNumBids(): number;
  function GetNumCommoditySearchResults(itemID: number): number;
  function GetNumItemSearchResults(itemKey: WoW.ItemKey): number;
  function GetNumOwnedAuctionTypes(): number;
  function GetNumOwnedAuctions(): number;
  function GetNumReplicateItems(): number;
  function GetOwnedAuctionInfo(ownedAuctionIndex: number): WoW.OwnedAuctionInfo | undefined;
  function GetOwnedAuctionType(ownedAuctionTypeIndex: number): WoW.ItemKey | undefined;
  function GetOwnedAuctions(): WoW.OwnedAuctionInfo[];
  function GetQuoteDurationRemaining(): number;
  function GetReplicateItemBattlePetInfo(index: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetReplicateItemInfo(index: number): LuaMultiReturn<[string | undefined, number | undefined, number, number, boolean | undefined, number, string | undefined, number, number, number, number, string | undefined, string | undefined, string | undefined, string | undefined, number, number, boolean | undefined]>;
  function GetReplicateItemLink(index: number): string | undefined;
  function GetReplicateItemTimeLeft(index: number): number;
  function GetTimeLeftBandInfo(timeLeftBand: Enum.AuctionHouseTimeLeftBand): LuaMultiReturn<[number, number]>;
  function HasFavorites(): boolean;
  function HasFullBidResults(): boolean;
  function HasFullBrowseResults(): boolean;
  function HasFullCommoditySearchResults(itemID: number): boolean;
  function HasFullItemSearchResults(itemKey: WoW.ItemKey): boolean;
  function HasFullOwnedAuctionResults(): boolean;
  function HasMaxFavorites(): boolean;
  function HasSearchResults(itemKey: WoW.ItemKey): boolean;
  function IsFavoriteItem(itemKey: WoW.ItemKey): boolean;
  function IsSellItemValid(item: any, displayError?: boolean): boolean;
  function IsThrottledMessageSystemReady(): boolean;
  function MakeItemKey(itemID: number, itemLevel?: number, itemSuffix?: number, battlePetSpeciesID?: number): WoW.ItemKey;
  function PlaceBid(auctionID: number, bidAmount: number): void;
  function PostCommodity(item: any, duration: number, quantity: number, unitPrice: number): boolean;
  function PostItem(item: any, duration: number, quantity: number, bid?: number, buyout?: number): boolean;
  function QueryBids(sorts: WoW.AuctionHouseSortType[], auctionIDs: number[]): void;
  function QueryOwnedAuctions(sorts: WoW.AuctionHouseSortType[]): void;
  function RefreshCommoditySearchResults(itemID: number): void;
  function RefreshItemSearchResults(itemKey: WoW.ItemKey, minLevelFilter?: number, maxLevelFilter?: number): void;
  /** This function should be used in place of an 'allItem' QueryAuctionItems call to query the entire auction house. */
  function ReplicateItems(): void;
  function RequestMoreBrowseResults(): void;
  function RequestMoreCommoditySearchResults(itemID: number): boolean;
  function RequestMoreItemSearchResults(itemKey: WoW.ItemKey): boolean;
  function RequestOwnedAuctionBidderInfo(auctionID: number): string;
  function SearchForFavorites(sorts: WoW.AuctionHouseSortType[]): void;
  function SearchForItemKeys(itemKeys: WoW.ItemKey[], sorts: WoW.AuctionHouseSortType[]): void;
  function SendBrowseQuery(query: WoW.AuctionHouseBrowseQuery): void;
  /** Search queries are restricted to 100 calls per minute. These should not be used to query the entire auction house. See ReplicateItems */
  function SendSearchQuery(itemKey: WoW.ItemKey, sorts: WoW.AuctionHouseSortType[], separateOwnerItems: boolean, minLevelFilter?: number, maxLevelFilter?: number): void;
  /** Search queries are restricted to 100 calls per minute. These should not be used to query the entire auction house. See ReplicateItems. ItemKey should have its iLVL and suffix cleared before calling. */
  function SendSellSearchQuery(itemKey: WoW.ItemKey, sorts: WoW.AuctionHouseSortType[], separateOwnerItems: boolean): void;
  function SetFavoriteItem(itemKey: WoW.ItemKey, setFavorite: boolean): void;
  function ShouldAutoPopulatePrice(): boolean;
  function StartCommoditiesPurchase(itemID: number, quantity: number): void;
  function SupportsCopperValues(): boolean;
}
declare namespace C_AuraContainerUtil {
  function ProcessAuraTooltipBackdropOptions(options: WoW.AuraContainerTooltipBackdropOptions): WoW.AuraContainerTooltipBackdropOptions;
  function ProcessAuraTooltipNineSliceOptions(options: WoW.AuraContainerTooltipNineSliceOptions): WoW.AuraContainerTooltipNineSliceOptions;
  function ProcessAuraTooltipTextureSliceOptions(options: WoW.AuraContainerTooltipTextureSliceOptions): WoW.AuraContainerTooltipTextureSliceOptions;
  function ProcessCustomAuraButtonApplicationBarOptions(options: WoW.CustomAuraButtonApplicationBarOptions): WoW.CustomAuraButtonApplicationBarOptions;
  function ProcessCustomAuraButtonApplicationCountOptions(options?: WoW.CustomAuraButtonApplicationCountOptions): WoW.CustomAuraButtonApplicationCountOptions;
  function ProcessCustomAuraButtonCasterNameOptions(options?: WoW.CustomAuraButtonCasterNameOptions): WoW.CustomAuraButtonCasterNameOptions;
  function ProcessCustomAuraButtonDispelTypeTextOptions(options?: WoW.CustomAuraButtonDispelTypeTextOptions): WoW.CustomAuraButtonDispelTypeTextOptions;
  function ProcessCustomAuraButtonDispelTypeTextureOptions(options?: WoW.CustomAuraButtonDispelTypeTextureOptions): WoW.CustomAuraButtonDispelTypeTextureOptions;
  function ProcessCustomAuraButtonDurationBarOptions(options?: WoW.CustomAuraButtonDurationBarOptions): WoW.CustomAuraButtonDurationBarOptions;
  function ProcessCustomAuraButtonDurationTextOptions(options?: WoW.CustomAuraButtonDurationTextOptions): WoW.CustomAuraButtonDurationTextOptions;
}
declare namespace C_AutoComplete {
  function GetAutoCompletePresenceID(name: string): number | undefined;
  function GetAutoCompleteRealms(): string[];
  function GetAutoCompleteResults(name: string, numResults: number, cursorPosition: number, allowFullMatch: boolean, includeFlags: number, excludeFlags: number): WoW.AutoCompleteResult[];
  function IsRecognizedName(name: string, includeFlags: number, excludeFlags: number): boolean;
}
declare namespace C_AutoLoot {
  function SetUseAutoLootToggle(useAutoLootToggle: boolean): void;
}
declare namespace C_AzeriteEmpoweredItem {
  function CanSelectPower(azeriteEmpoweredItemLocation: any, powerID: number): boolean;
  function ConfirmAzeriteEmpoweredItemRespec(azeriteEmpoweredItemLocation: any): void;
  function GetAllTierInfo(azeriteEmpoweredItemLocation: any): WoW.AzeriteEmpoweredItemTierInfo[];
  function GetAllTierInfoByItemID(itemInfo: string | number, classID?: number): WoW.AzeriteEmpoweredItemTierInfo[];
  function GetAzeriteEmpoweredItemRespecCost(): number;
  function GetPowerInfo(powerID: number): WoW.AzeriteEmpoweredItemPowerInfo | undefined;
  function GetPowerText(azeriteEmpoweredItemLocation: any, powerID: number, level: Enum.AzeritePowerLevel): WoW.AzeriteEmpoweredItemPowerText | undefined;
  function GetSpecsForPower(powerID: number): WoW.AzeriteSpecInfo[] | undefined;
  function HasAnyUnselectedPowers(azeriteEmpoweredItemLocation: any): boolean;
  function HasBeenViewed(azeriteEmpoweredItemLocation: any): boolean;
  function IsAzeriteEmpoweredItem(itemLocation: any): boolean;
  function IsAzeriteEmpoweredItemByID(itemInfo: string | number): boolean;
  function IsAzeritePreviewSourceDisplayable(itemInfo: string | number, classID?: number): boolean;
  function IsHeartOfAzerothEquipped(): boolean;
  function IsPowerAvailableForSpec(powerID: number, specID: number): boolean;
  function IsPowerSelected(azeriteEmpoweredItemLocation: any, powerID: number): boolean;
  function SelectPower(azeriteEmpoweredItemLocation: any, powerID: number): boolean;
  function SetHasBeenViewed(azeriteEmpoweredItemLocation: any): void;
}
declare namespace C_AzeriteEssence {
  function ActivateEssence(essenceID: number, milestoneID: number): void;
  function CanActivateEssence(essenceID: number, milestoneID: number): boolean;
  function CanDeactivateEssence(milestoneID: number): boolean;
  function CanOpenUI(): boolean;
  function ClearPendingActivationEssence(): void;
  function CloseForge(): void;
  function GetEssenceHyperlink(essenceID: number, rank: number): string;
  function GetEssenceInfo(essenceID: number): WoW.AzeriteEssenceInfo | undefined;
  function GetEssences(): WoW.AzeriteEssenceInfo[] | undefined;
  function GetMilestoneEssence(milestoneID: number): number | undefined;
  function GetMilestoneInfo(milestoneID: number): WoW.AzeriteMilestoneInfo | undefined;
  function GetMilestoneSpell(milestoneID: number): number | undefined;
  function GetMilestones(): WoW.AzeriteMilestoneInfo[] | undefined;
  function GetNumUnlockedEssences(): number;
  function GetNumUsableEssences(): number;
  function GetPendingActivationEssence(): number;
  function HasNeverActivatedAnyEssences(): boolean;
  function HasPendingActivationEssence(): boolean;
  function IsAtForge(): boolean;
  function SetPendingActivationEssence(essenceID: number): void;
  function UnlockMilestone(milestoneID: number): void;
}
declare namespace C_AzeriteItem {
  function FindActiveAzeriteItem(): any | undefined;
  function GetAzeriteItemXPInfo(azeriteItemLocation: any): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetPowerLevel(azeriteItemLocation: any): number;
  function GetUnlimitedPowerLevel(azeriteItemLocation: any): number;
  function HasActiveAzeriteItem(): boolean;
  function IsAzeriteItem(itemLocation: any): boolean;
  function IsAzeriteItemAtMaxLevel(): boolean;
  function IsAzeriteItemByID(itemInfo: string | number): boolean;
  function IsAzeriteItemEnabled(azeriteItemLocation: any): boolean;
  function IsUnlimitedLevelingUnlocked(): boolean;
}
declare namespace C_Bank {
  function AreAnyBankTypesViewable(): boolean;
  function AutoDepositItemsIntoBank(bankType: Enum.BankType): void;
  function BankBagTypeAndIDToInvSlot(bankType: Enum.BankType, slotIndex: number): number | undefined;
  function CanDepositMoney(bankType: Enum.BankType): boolean;
  function CanPurchaseBankTab(bankType: Enum.BankType): boolean;
  function CanUseBank(bankType: Enum.BankType): boolean;
  function CanViewBank(bankType: Enum.BankType): boolean;
  function CanWithdrawMoney(bankType: Enum.BankType): boolean;
  function CloseBankFrame(): void;
  function DepositMoney(bankType: Enum.BankType, amount: number): void;
  function DoesBankTypeSupportAutoDeposit(bankType: Enum.BankType): boolean;
  function DoesBankTypeSupportMoneyTransfer(bankType: Enum.BankType): boolean;
  function FetchBankLockedReason(bankType: Enum.BankType): Enum.BankLockedReason | undefined;
  function FetchDepositedMoney(bankType: Enum.BankType): number;
  function FetchMaxNumBankTabs(bankType: Enum.BankType): number;
  function FetchNextPurchasableBankTabData(bankType: Enum.BankType): WoW.PurchasableBankTabData | undefined;
  function FetchNumPurchasedBankTabs(bankType: Enum.BankType): number;
  function FetchPurchasedBankTabData(bankType: Enum.BankType): WoW.BankTabData[];
  function FetchPurchasedBankTabIDs(bankType: Enum.BankType): Enum.BagIndex[];
  function FetchViewableBankTypes(): Enum.BankType[];
  function HasMaxBankTabs(bankType: Enum.BankType): boolean;
  function IsItemAllowedInBankType(bankType: Enum.BankType, itemLocation: any): boolean;
  function PurchaseBankTab(bankType: Enum.BankType): void;
  function ShouldUsePlayerBagsInBank(): boolean;
  function UpdateBankTabSettings(bankType: Enum.BankType, tabID: Enum.BagIndex, tabName: string, tabIcon: string, depositFlags: Enum.BagSlotFlags): void;
  function WithdrawMoney(bankType: Enum.BankType, amount: number): void;
}
declare namespace C_BarberShop {
  function ApplyCustomizationChoices(): boolean;
  function Cancel(): void;
  function ClearPreviewChoices(clearSavedChoices?: boolean): void;
  function GetAvailableCustomizations(): WoW.CharCustomizationCategory[] | undefined;
  function GetCurrentCameraZoom(): number;
  function GetCurrentCharacterData(): WoW.PlayerInfoCharacterData | undefined;
  function GetCurrentCost(): number;
  function GetViewingChrModel(): number | undefined;
  function HasAlteredForm(): boolean;
  function HasAnyChanges(): boolean;
  function HasCustomizationFeature(featureMask: Enum.ChrModelFeatureFlags): boolean;
  function IsViewingAlteredForm(): boolean;
  function MarkCustomizationChoiceAsSeen(choiceID: number): void;
  function MarkCustomizationOptionAsSeen(optionID: number): void;
  function PreviewCustomizationChoice(optionID: number, choiceID: number): void;
  function RandomizeCustomizationChoices(): void;
  function ResetCameraRotation(): void;
  function ResetCustomizationChoices(): void;
  function RotateCamera(diffDegrees: number): void;
  function SaveSeenChoices(): void;
  function SetCameraDistanceOffset(offset: number): void;
  function SetCameraZoomLevel(zoomLevel: number, keepCustomZoom?: boolean): void;
  function SetCustomizationChoice(optionID: number, choiceID: number): void;
  function SetModelDressState(dressedState: boolean): void;
  function SetSelectedSex(sex: Enum.UnitSex): void;
  function SetViewingAlteredForm(isViewingAlteredForm: boolean): void;
  function SetViewingChrModel(chrModelID?: number, spellShapeshiftFormID?: number): void;
  function SetViewingShapeshiftForm(shapeshiftFormID?: number): void;
  function ZoomCamera(zoomAmount: number): void;
}
declare namespace C_BarberShopInternal {
  function SetQAMode(qaModeEnabled: boolean): void;
}
declare namespace C_BattleNet {
  function AreFriendTagsEnabled(): boolean;
  function AreHighResTexturesInstalled(): boolean;
  function AreRealIDFriendsEnabled(): boolean;
  function AreTitleFriendCustomNamesEnabled(): boolean;
  function AreTitleFriendsEnabled(): boolean;
  function BNCheckBattleTagInviteToRecentAlly(recentAllyGUID: string): void;
  function BNCheckTitleFriendInviteToUnit(unit: string): void;
  function CanToggleHighResTexturesWithoutClientReload(): boolean;
  function GetAccountInfoByGUID(guid: string): WoW.BNetAccountInfo | undefined;
  function GetAccountInfoByID(id: number, wowAccountGUID?: string): WoW.BNetAccountInfo | undefined;
  function GetCustomTitleFriendName(id: number): string | undefined;
  function GetDefaultTitleWhisperTarget(id: number): string | undefined;
  function GetFriendAccountInfo(friendIndex: number, wowAccountGUID?: string): WoW.BNetAccountInfo | undefined;
  function GetFriendGameAccountInfo(friendIndex: number, accountIndex: number): WoW.BNetGameAccountInfo | undefined;
  function GetFriendInviteInfo(inviteIndex: number): WoW.BNetFriendInviteInfo | undefined;
  function GetFriendLevelFromInviteText(inviteText: string): Enum.BattleNetFriendLevel;
  function GetFriendNumGameAccounts(friendIndex: number): number;
  function GetGameAccountInfoByGUID(guid: string): WoW.BNetGameAccountInfo | undefined;
  function GetGameAccountInfoByID(id: number): WoW.BNetGameAccountInfo | undefined;
  function InstallHighResTextures(): void;
  function InviteFriend(gameAccountID: number): void;
  function IsBattleNetFriendsListEnabled(): boolean;
  function IsBattleNetFriendsListSupported(): boolean;
  function IsFriendTagSupportedForCurrentGameType(friendTag: Enum.BattleNetFriendTag): boolean;
  function IsGameAccountOnSameRealm(id: number): boolean;
  function SearchFriends(searchInfo: WoW.AuroraFriendsSearchInfo): number[];
  function SendGameData(gameAccountID: number, prefix: string, data: string): Enum.SendAddonMessageResult;
  function SendTitleFriendInviteByName(name: string): void;
  function SendVerifiedBattleNetFriendInvite(): void;
  function SendWhisper(bnetAccountID: number, text: string): boolean;
  function SetAFK(isAFK?: boolean): void;
  function SetAppearOffline(isAppearOffline?: boolean): void;
  function SetBlocked(bnetAccountID: number, block: boolean): void;
  function SetCustomMessage(text: string): boolean;
  function SetCustomTitleFriendName(id: number, customName: string): void;
  function SetDND(isDND?: boolean): void;
  function SetFriendTags(id: number, friendTags: Enum.BattleNetFriendTag[]): void;
}
declare namespace C_BehavioralMessaging {
  function SendNotificationReceipt(dbId: any, openTimeSeconds: number, readTimeSeconds: number): void;
}
declare namespace C_BlizzCon2026 {
  function GetExperience(): Enum.Bc26Experience;
  function IsActive(): boolean;
  function IsColdSwapFeatureEnabled(): boolean;
  function SetExperience(experience: Enum.Bc26Experience): void;
}
declare namespace C_Browser {
  function CloseFullscreenBrowser(): void;
}
declare namespace C_CVar {
  function AreCVarsLoaded(): boolean;
  function GetCVar(name: string): string | undefined;
  function GetCVarBitfield(name: string, index: number): boolean | undefined;
  function GetCVarBool(name: string): boolean | undefined;
  function GetCVarDefault(name: string): string | undefined;
  function GetCVarInfo(name: string): LuaMultiReturn<[string, string, boolean, boolean, boolean, boolean, boolean]>;
  function RegisterCVar(name: string, value?: string): void;
  function RemoveTempCVar(name: string): void;
  function ResetTestCVars(): void;
  function SetCVar(name: string, value?: string): boolean;
  function SetCVarBitfield(name: string, index: number, value: boolean): boolean;
  function SetTempCVar(name: string, value?: string): void;
}
declare namespace C_Calendar {
  function AddEvent(): void;
  function AreNamesReady(): boolean;
  function CanAddEvent(): boolean;
  function CanSendInvite(): boolean;
  function CloseEvent(): void;
  function ContextMenuEventCanComplain(offsetMonths: number, monthDay: number, eventIndex: number): boolean;
  function ContextMenuEventCanEdit(offsetMonths: number, monthDay: number, eventIndex: number): boolean;
  function ContextMenuEventCanRemove(offsetMonths: number, monthDay: number, eventIndex: number): boolean;
  function ContextMenuEventClipboard(): boolean;
  function ContextMenuEventCopy(): void;
  function ContextMenuEventGetCalendarType(): string | undefined;
  function ContextMenuEventPaste(offsetMonths: number, monthDay: number): void;
  function ContextMenuEventRemove(): void;
  function ContextMenuEventSignUp(): void;
  function ContextMenuGetEventIndex(): WoW.CalendarEventIndexInfo | undefined;
  function ContextMenuInviteAvailable(): void;
  function ContextMenuInviteDecline(): void;
  function ContextMenuInviteRemove(): void;
  function ContextMenuInviteTentative(): void;
  function ContextMenuSelectEvent(offsetMonths: number, monthDay: number, eventIndex: number): void;
  function CreateCommunitySignUpEvent(): void;
  function CreateGuildAnnouncementEvent(): void;
  function CreateGuildSignUpEvent(): void;
  function CreatePlayerEvent(): void;
  function EventAvailable(): void;
  function EventCanEdit(): boolean;
  function EventClearAutoApprove(): void;
  function EventClearLocked(): void;
  function EventClearModerator(inviteIndex: number): void;
  function EventDecline(): void;
  function EventGetCalendarType(): string | undefined;
  function EventGetClubId(): string | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function EventGetInvite(eventIndex: number): MaybeSecret<WoW.CalendarEventInviteInfo> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function EventGetInviteResponseTime(eventIndex: number): MaybeSecret<WoW.CalendarTime> | undefined;
  function EventGetInviteSortCriterion(): LuaMultiReturn<[string, boolean]>;
  function EventGetSelectedInvite(): number | undefined;
  function EventGetStatusOptions(eventIndex: number): WoW.CalendarEventStatusOption[];
  function EventGetTextures(eventType: Enum.CalendarEventType): WoW.CalendarEventTextureInfo[];
  function EventGetTypes(): string[];
  function EventGetTypesDisplayOrdered(): WoW.CalendarEventTypeDisplayInfo[];
  function EventHasPendingInvite(): boolean;
  function EventHaveSettingsChanged(): boolean;
  function EventInvite(name: string): void;
  function EventRemoveInvite(inviteIndex: number): void;
  function EventRemoveInviteByGuid(guid: string): void;
  function EventSelectInvite(inviteIndex: number): void;
  function EventSetAutoApprove(): void;
  function EventSetClubId(clubId?: string): void;
  function EventSetDate(month: number, monthDay: number, year: number): void;
  function EventSetDescription(description: string): void;
  function EventSetInviteStatus(eventIndex: number, status: Enum.CalendarStatus): void;
  function EventSetLocked(): void;
  function EventSetModerator(inviteIndex: number): void;
  function EventSetTextureID(textureIndex: number): void;
  function EventSetTime(hour: number, minute: number): void;
  function EventSetTitle(title: string): void;
  function EventSetType(typeIndex: Enum.CalendarEventType): void;
  function EventSignUp(): void;
  function EventSortInvites(criterion: string, reverse: boolean): void;
  function EventTentative(): void;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetClubCalendarEvents(clubId: string, startTime: WoW.CalendarTime, endTime: WoW.CalendarTime): MaybeSecret<WoW.CalendarDayEvent[]>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetDayEvent(monthOffset: number, monthDay: number, index: number): MaybeSecret<WoW.CalendarDayEvent> | undefined;
  function GetDefaultGuildFilter(): WoW.CalendarGuildFilterInfo;
  function GetEventIndex(): WoW.CalendarEventIndexInfo | undefined;
  function GetEventIndexInfo(eventID: any, monthOffset?: number, monthDay?: number): WoW.CalendarEventIndexInfo | undefined;
  function GetEventInfo(): WoW.CalendarEventInfo | undefined;
  function GetFirstPendingInvite(offsetMonths: number, monthDay: number): number | undefined;
  function GetGuildEventInfo(index: number): WoW.CalendarGuildEventInfo | undefined;
  function GetGuildEventSelectionInfo(index: number): WoW.CalendarEventIndexInfo | undefined;
  function GetHolidayInfo(monthOffset: number, monthDay: number, index: number): WoW.CalendarHolidayInfo | undefined;
  function GetMaxCreateDate(): WoW.CalendarTime;
  function GetMinDate(): WoW.CalendarTime;
  function GetMonthInfo(offsetMonths?: number): WoW.CalendarMonthInfo;
  function GetNextClubId(): string | undefined;
  function GetNumDayEvents(offsetMonths: number, monthDay: number): number;
  function GetNumGuildEvents(): number;
  function GetNumInvites(): number;
  function GetNumPendingInvites(): number;
  function GetRaidInfo(offsetMonths: number, monthDay: number, eventIndex: number): WoW.CalendarRaidInfo | undefined;
  function IsActionPending(): boolean;
  function IsEventOpen(): boolean;
  function MassInviteCommunity(clubId: string, minLevel: number, maxLevel: number, maxRankOrder?: number): void;
  function MassInviteGuild(minLevel: number, maxLevel: number, maxRankOrder: number): void;
  function OpenCalendar(): void;
  function OpenEvent(offsetMonths: number, monthDay: number, index: number): boolean;
  function RemoveEvent(): void;
  function SetAbsMonth(month: number, year: number): void;
  function SetMonth(offsetMonths: number): void;
  function SetNextClubId(clubId?: string): void;
  function UpdateEvent(): void;
}
declare namespace C_CampaignInfo {
  function GetAvailableCampaigns(): number[];
  function GetCampaignChapterInfo(campaignChapterID: number): WoW.CampaignChapterInfo | undefined;
  function GetCampaignID(questID: number): number;
  function GetCampaignInfo(campaignID: number): WoW.CampaignInfo | undefined;
  function GetChapterIDs(campaignID: number): number[] | undefined;
  function GetCurrentChapterID(campaignID: number): number | undefined;
  function GetFailureReason(campaignID: number): WoW.CampaignFailureReason | undefined;
  function GetState(campaignID: number): Enum.CampaignState;
  function IsCampaignQuest(questID: number): boolean;
  function SortAsNormalQuest(campaignID: number): boolean;
}
declare namespace C_CatalogShop {
  function BulkPurchaseProducts(productIDs: number[]): boolean;
  function BulkRefundDecors(decorGUIDs: string[]): void;
  function CloseCatalogShopInteraction(): void;
  function ConfirmHousingPurchase(productIDs: number[]): void;
  function FindBestCurrencyProductForNeededAmount(vcCurrencyCode: string, amountNeeded: number): number | undefined;
  function GetAvailableCategoryIDs(): number[];
  function GetAvailableTransmogRaceInfos(): WoW.AvailableRaceInfo[];
  function GetCatalogShopProductDisplayInfo(catalogShopProductID: number): WoW.CatalogShopProductDisplayInfo;
  function GetCategoryInfo(categoryID: number): WoW.CatalogShopCategoryInfo;
  function GetCategorySectionInfo(categoryID: number, sectionID: number): WoW.CatalogShopSectionInfo;
  function GetFailureInfo(): LuaMultiReturn<[any | undefined, number | undefined]>;
  function GetFirstCategoryByProductID(productID: number): WoW.CatalogShopCategoryInfo | undefined;
  function GetNewProducts(): number[];
  function GetProductAvailabilityTimeRemainingSecs(catalogShopProductID: number): number | undefined;
  function GetProductIDsForBundle(bundleProductID: number): WoW.CatalogShopBundleChildInfo[];
  function GetProductIDsForCategory(categoryID: number): number[];
  function GetProductIDsForCategorySection(categoryID: number, sectionID: number): number[];
  function GetProductInfo(productID: number): WoW.CatalogShopProductInfo | undefined;
  function GetProductSortOrder(categoryID: number, sectionID: number, productID: number): number | undefined;
  function GetRefundableDecors(productIdFilterOpt?: number): LuaMultiReturn<[WoW.RefundableDecorInfo[], number]>;
  function GetSectionIDsForCategory(categoryID: number): number[];
  function GetSpellVisualInfoForMount(spellVisualID: number): WoW.CatalogShopSpellVisualInfo;
  function GetVCProductInfos(): WoW.CatalogShopVCProductInfo[];
  function GetVirtualCurrencyBalance(currencyCode: string): string | undefined;
  function HasNewProducts(): boolean;
  function IsProductIncludedInAnyBundle(productID: number): boolean;
  function IsShop2Enabled(): boolean | undefined;
  function OnLegalDisclaimerClicked(catalogShopProductID: number): void;
  function OnLegalPersonalizedOptOutClicked(): void;
  function OpenCatalogShopInteractionFromHouse(): string;
  function OpenCatalogShopInteractionFromShop(): string;
  function ProductDisplayedTelemetry(categoryId: number, sectionId: number, catalogShopProductID: number): void;
  function ProductSelectedTelemetry(categoryId: number, sectionId: number, catalogShopProductID: number, wasCodeSelection: boolean): void;
  function PurchaseProduct(productID: number): boolean;
  function RefreshRefundableDecors(): void;
  function RefreshVirtualCurrencyBalance(currencyCode: string): void;
  function ShouldShowHousingWarning(): boolean;
  function StartHousingVCPurchaseConfirmation(productID: number): void;
}
declare namespace C_ChallengeMode {
  function CanUseKeystoneInCurrentMap(itemLocation: any): boolean;
  function ClearKeystone(): void;
  function CloseKeystoneFrame(): void;
  function GetActiveChallengeMapID(): number | undefined;
  function GetActiveKeystoneInfo(): LuaMultiReturn<[number, number[], boolean]>;
  function GetAffixInfo(affixID: number): LuaMultiReturn<[string | undefined, string | undefined, number | undefined]>;
  function GetChallengeCompletionInfo(): WoW.ChallengeCompletionInfo;
  function GetDeathCount(): LuaMultiReturn<[number | undefined, number | undefined]>;
  /** Returns a color value from the passed in overall season M+ rating. */
  function GetDungeonScoreRarityColor(dungeonScore: number): any;
  function GetGuildLeaders(): WoW.ChallengeModeGuildTopAttempt[] | undefined;
  /** Returns a color value from the passed in keystone level. */
  function GetKeystoneLevelRarityColor(level: number): any;
  /** Returns how much time is left before player is automatically flagged as a leaver (and removed from the group) for exiting a restricted challenge mode instance */
  function GetLeaverPenaltyWarningTimeLeft(): number;
  function GetMapScoreInfo(): WoW.MythicPlusRatingLinkInfo[] | undefined;
  function GetMapTable(): number[];
  function GetMapUIInfo(mapChallengeModeID: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined]>;
  /** Gets the overall season mythic+ rating for the player. */
  function GetOverallDungeonScore(): number;
  function GetPowerLevelDamageHealthMod(powerLevel: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetSlottedKeystoneInfo(): LuaMultiReturn<[number | undefined, number[] | undefined, number | undefined]>;
  /** Returns a color value from the passed in mythic+ rating from the combined affix scores for a specific dungeon */
  function GetSpecificDungeonOverallScoreRarityColor(specificDungeonOverallScore: number): any;
  /** Returns a color value from the passed in mythic+ rating for a specific dungeon. */
  function GetSpecificDungeonScoreRarityColor(specificDungeonScore: number): any;
  function GetStartTime(): number;
  function HasSlottedKeystone(): boolean;
  function IsChallengeModeActive(): boolean;
  function IsChallengeModeResettable(): boolean;
  function RemoveKeystone(): boolean;
  function RequestLeaders(mapChallengeModeID: number): void;
  function Reset(): void;
  function SlotKeystone(): void;
  function StartChallengeMode(): boolean;
}
declare namespace C_ChatBubbles {
  function GetAllChatBubbles(includeForbidden?: boolean): any[];
}
declare namespace C_ChatInfo {
  /** Returns false if addons are allowed to send outgoing chat messages. This is controlled on a realm-by-realm basis (tournament realms allow it), and the ability for addons to receive comms is controlled separately. */
  function AreOutgoingAddonChatMessagesRestricted(): boolean;
  function CanPlayerSpeakLanguage(languageId: number): boolean;
  function CancelEmote(): void;
  function DropCautionaryChatMessage(confirmNumber: number): void;
  function GetChannelInfoFromIdentifier(channelIdentifier: string): WoW.ChatChannelInfo | undefined;
  function GetChannelRosterInfo(channelIndex: number, rosterIndex: number): LuaMultiReturn<[string | undefined, boolean | undefined, boolean | undefined, string | undefined]>;
  function GetChannelRuleset(channelIndex: number): Enum.ChatChannelRuleset;
  function GetChannelRulesetForChannelID(channelID: number): Enum.ChatChannelRuleset;
  function GetChannelShortcut(channelIndex: number): string;
  function GetChannelShortcutForChannelID(channelID: number): string;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetChatLineSenderGUID(chatLine: number): MaybeSecret<string>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetChatLineSenderName(chatLine: number): MaybeSecret<string>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetChatLineText(chatLine: number): MaybeSecret<string>;
  function GetChatTypeName(typeID: number): string | undefined;
  function GetClubStreamIDs(clubID: string): string[];
  function GetColorForChatType(chatType: string): any | undefined;
  function GetGeneralChannelID(): number;
  function GetGeneralChannelLocalID(): number | undefined;
  function GetMentorChannelID(): number;
  function GetNumActiveChannels(): number;
  function GetNumReservedChatWindows(): number;
  function GetRegisteredAddonMessagePrefixes(): string[];
  /** Returns true if API security restrictions regarding chat messaging are in effect. */
  function InChatMessagingLockdown(): boolean;
  function IsAddonMessagePrefixRegistered(prefix: string): boolean;
  function IsChannelRegional(channelIndex: number): boolean;
  function IsChannelRegionalForChannelID(channelID: number): boolean;
  function IsChatLineCensored(chatLine: number): boolean;
  function IsLoggingChat(): boolean;
  function IsLoggingCombat(): LuaMultiReturn<[boolean, boolean]>;
  function IsPartyChannelType(channelType: Enum.ChatChannelType): boolean;
  function IsRegionalServiceAvailable(): boolean;
  function IsTimerunningPlayer(playerGUID: MaybeSecret<string>): boolean;
  function IsValidChatLine(chatLine?: number): boolean;
  function IsValidCombatFilterName(name: string): boolean;
  function PerformEmote(emoteName: string, targetName?: string, suppressMoveError?: boolean): boolean;
  /** Registers interest in addon messages with this prefix, cannot be an empty string. */
  function RegisterAddonMessagePrefix(prefix: string): Enum.RegisterAddonMessagePrefixResult;
  function ReplaceIconAndGroupExpressions(input: MaybeSecret<string>, noIconReplacement?: boolean, noGroupReplacement?: boolean): string;
  function RequestCanLocalWhisperTarget(whisperTarget: string): void;
  function ResetDefaultZoneChannels(): void;
  /** Sends a text payload to other clients specified by chatChannel and target which are registered to listen for prefix. */
  function SendAddonMessage(prefix: string, message: string, chatType?: string, target?: string): Enum.SendAddonMessageResult;
  /** Sends a text payload to other clients specified by chatChannel and target which are registered to listen for prefix. Intended for plain text payloads; logged and throttled. */
  function SendAddonMessageLogged(prefix: string, message: string, chatType?: string, target?: string): Enum.SendAddonMessageResult | undefined;
  function SendCautionaryChatMessage(confirmNumber: number): void;
  function SendChatMessage(message: string, chatType?: any, languageID?: number, target?: string): void;
  function SwapChatChannelsByChannelIndex(firstChannelIndex: number, secondChannelIndex: number): void;
  function UncensorChatLine(chatLine: number): void;
}
declare namespace C_ChromieTime {
  function CloseUI(): void;
  function GetChromieTimeExpansionOption(expansionRecID: number): WoW.ChromieTimeExpansionInfo | undefined;
  function GetChromieTimeExpansionOptions(): WoW.ChromieTimeExpansionInfo[];
  function SelectChromieTimeOption(chromieTimeExpansionInfoId: number): void;
}
declare namespace C_CinematicList {
  function GetUICinematicList(): WoW.UICinematic[];
}
declare namespace C_ClassColor {
  function GetClassColor(className: MaybeSecret<string>, tintColor?: any): any | undefined;
}
declare namespace C_ClassTalents {
  /** Returns true only if the player has staged changes and can commit their talents in their current state. */
  function CanChangeTalents(): LuaMultiReturn<[boolean, boolean, string | undefined]>;
  function CanCreateNewConfig(): boolean;
  /** Returns true if the player could switch talents if they staged a proper loadout. */
  function CanEditTalents(): LuaMultiReturn<[boolean, string]>;
  function CommitConfig(savedConfigID?: number): boolean;
  function DeleteConfig(configID: number): boolean;
  function GetActiveConfigID(): number | undefined;
  /** Returns the SubTreeID of the player's active Hero Talent Specialization SubTree. */
  function GetActiveHeroTalentSpec(): number | undefined;
  function GetConfigIDsBySpecID(specID?: number): number[];
  function GetHasStarterBuild(): boolean;
  /** Returns the SubTreeIDs of the Hero Talent Specializations available to a Class Specialization and config; Returns nothing if none available */
  function GetHeroTalentSpecsForClassSpec(configID?: number, classSpecID?: number): LuaMultiReturn<[number[] | undefined, number | undefined]>;
  function GetLastSelectedSavedConfigID(specID: number): number | undefined;
  function GetNextStarterBuildPurchase(): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetStarterBuildActive(): boolean;
  function GetTraitTreeForSpec(specID: number): number | undefined;
  /** Returns whether the player has any unspent talent points in their active hero talent tree. If hasUnspentPoints is true, numHeroPoints will be greater than zero. */
  function HasUnspentHeroTalentPoints(): LuaMultiReturn<[boolean, number]>;
  /** Returns whether the player has any unspent talent points in their class or spec talent trees. If hasUnspentPoints is true, the number of unspent points for at least one of the trees will be greater than zero. Hero talent points are not included by this function. */
  function HasUnspentTalentPoints(): LuaMultiReturn<[boolean, number, number]>;
  function ImportLoadout(configID: number, entries: WoW.ImportLoadoutEntryInfo[], name: string, importString?: string): LuaMultiReturn<[boolean, string]>;
  function InitializeViewLoadout(specID: number, level: number): void;
  /** New configs may or may not be populated and ready to load immediately after creation. Avoid calling for configs intentionally created empty. */
  function IsConfigPopulated(configID: number): boolean;
  function LoadConfig(configID: number, autoApply: boolean): LuaMultiReturn<[Enum.LoadConfigResult, string | undefined, number[]]>;
  function RenameConfig(configID: number, name: string): boolean;
  function RequestNewConfig(name: string): boolean;
  function SaveConfig(configID: number): boolean;
  function SetStarterBuildActive(active: boolean): Enum.LoadConfigResult;
  function SetUsesSharedActionBars(configID: number, usesShared: boolean): void;
  /** Loads loadout for the current specialization by dropdown index. Indices start at 1. */
  function SwitchToLoadoutByIndex(loadoutIndex: number): void;
  /** Loads loadout for the current specialization by name. Loads the first one found in the case of duplicate names. */
  function SwitchToLoadoutByName(loadoutName: string): void;
  /** Activates specialization for the current class by index in the order within the Specializations tab. Indices start at 1. */
  function SwitchToSpecializationByIndex(specIndex: number): void;
  /** Activates specialization for the current class by spec name. */
  function SwitchToSpecializationByName(specName: string): void;
  function UpdateLastSelectedSavedConfigID(specID: number, configID?: number): void;
  function ViewLoadout(entries: WoW.ImportLoadoutEntryInfo[], importString?: string): boolean;
}
declare namespace C_ClickBindings {
  function CanSpellBeClickBound(spellID: MaybeSecret<string | number>): boolean;
  function ExecuteBinding(targetToken: string, button: string, modifiers: number): void;
  function GetBindingType(button: string, modifiers: number): Enum.ClickBindingType;
  function GetEffectiveInteractionButton(button: string, modifiers: number): string;
  function GetProfileInfo(): WoW.ClickBindingInfo[];
  function GetTutorialShown(): boolean;
  function ResetCurrentProfile(): void;
  function SetProfileByInfo(infoVec: WoW.ClickBindingInfo[]): void;
  function SetTutorialShown(): void;
}
declare namespace C_ClientScene {
  function IsSceneTypeActive(desiredSceneType?: Enum.ClientSceneType): boolean;
}
declare namespace C_Club {
  function AcceptInvitation(clubId: string): void;
  function AddClubStreamChatChannel(clubId: string, streamId: string): void;
  function AdvanceStreamViewMarker(clubId: string, streamId: string): void;
  function AreMembersReady(clubId: string): boolean;
  function AssignMemberRole(clubId: string, memberId: string, roleId: Enum.ClubRoleIdentifier): void;
  function CanResolvePlayerLocationFromClubMessageData(clubId: string, streamId: string, epoch: number, position: number): boolean;
  function ClearAutoAdvanceStreamViewMarker(): void;
  function ClearClubPresenceSubscription(): void;
  function CompareBattleNetDisplayName(clubId: string, lhsMemberId: number, rhsMemberId: number): number;
  function CreateClub(name: string, shortName: string | undefined, description: string, clubType: Enum.ClubType, avatarId: number, isCrossFaction?: boolean): void;
  /** Check the canCreateStream privilege. */
  function CreateStream(clubId: string, name: string, subject: string, leadersAndModeratorsOnly: boolean): void;
  /** Check canCreateTicket privilege. */
  function CreateTicket(clubId: string, allowedRedeemCount?: number, duration?: number, defaultStreamId?: string, isCrossFaction?: boolean): void;
  function DeclineInvitation(clubId: string): void;
  /** Check the canDestroy privilege. */
  function DestroyClub(clubId: string): void;
  function DestroyMessage(clubId: string, streamId: string, messageId: WoW.ClubMessageIdentifier): void;
  /** Check canDestroyStream privilege. */
  function DestroyStream(clubId: string, streamId: string): void;
  /** Check canDestroyTicket privilege. */
  function DestroyTicket(clubId: string, ticketId: string): void;
  function DoesAnyCommunityHaveUnreadMessages(): boolean;
  function DoesCommunityHaveMembersOfTheOppositeFaction(clubId: string): boolean;
  /** nil arguments will not change existing club data */
  function EditClub(clubId: string, name?: string, shortName?: string, description?: string, avatarId?: number, broadcast?: string, crossFaction?: boolean): void;
  function EditMessage(clubId: string, streamId: string, messageId: WoW.ClubMessageIdentifier, message: string): void;
  /** Check the canSetStreamName, canSetStreamSubject, canSetStreamAccess privileges. nil arguments will not change existing stream data. */
  function EditStream(clubId: string, streamId: string, name?: string, subject?: string, leadersAndModeratorsOnly?: boolean): void;
  function Flush(): void;
  function FocusCommunityStreams(): void;
  function FocusMembers(clubId: string): void;
  function FocusStream(clubId: string, streamId: string): boolean;
  function GetAssignableRoles(clubId: string, memberId: string): Enum.ClubRoleIdentifier[];
  /** listen for AVATAR_LIST_UPDATED event. This can happen if we haven't downloaded the battle.net avatar list yet */
  function GetAvatarIdList(clubType: Enum.ClubType): number[] | undefined;
  function GetClubCapacity(): number;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetClubInfo(clubId: string): MaybeSecret<WoW.ClubInfo> | undefined;
  function GetClubLimits(clubType: Enum.ClubType): WoW.ClubLimits;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetClubMembers(clubId: string, streamId?: string): MaybeSecret<string[]>;
  /** The privileges for the logged in user for this club */
  function GetClubPrivileges(clubId: string): WoW.ClubPrivilegeInfo;
  function GetClubStreamNotificationSettings(clubId: string): WoW.ClubStreamNotificationSetting[];
  function GetCommunityNameResultText(result: Enum.ValidateNameResult): string | undefined;
  function GetGuildClubId(): string | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetInfoFromLastCommunityChatLine(): LuaMultiReturn<[MaybeSecret<WoW.ClubMessageInfo> | undefined, MaybeSecret<string> | undefined, MaybeSecret<string> | undefined, MaybeSecret<Enum.ClubType> | undefined]>;
  /** Returns a list of players that you can send a request to a Battle.net club. Returns an empty list for Character based clubs */
  function GetInvitationCandidates(filter: string | undefined, maxResults: number | undefined, cursorPosition: number | undefined, allowFullMatch: boolean | undefined, clubId: string): WoW.ClubInvitationCandidateInfo[];
  /** Get info about a specific club the active player has been invited to. */
  function GetInvitationInfo(clubId: string): WoW.ClubSelfInvitationInfo | undefined;
  /** Get the pending invitations for this club. Call RequestInvitationsForClub() to retrieve invitations from server. */
  function GetInvitationsForClub(clubId: string): WoW.ClubInvitationInfo[];
  /** These are the clubs the active player has been invited to. */
  function GetInvitationsForSelf(): WoW.ClubSelfInvitationInfo[];
  function GetLastTicketResponse(ticket: string): LuaMultiReturn<[Enum.ClubErrorType | undefined, WoW.ClubInfo | undefined, boolean | undefined]>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetMemberInfo(clubId: string, memberId: string): MaybeSecret<WoW.ClubMemberInfo> | undefined;
  /** Info for the logged in user for this club */
  function GetMemberInfoForSelf(clubId: string): WoW.ClubMemberInfo | undefined;
  /** Get info about a particular message. Secret: SecretInChatMessagingLockdown. */
  function GetMessageInfo(clubId: string, streamId: string, messageId: WoW.ClubMessageIdentifier): MaybeSecret<WoW.ClubMessageInfo> | undefined;
  /** Get the ranges of the messages currently downloaded. Secret: SecretInChatMessagingLockdown. */
  function GetMessageRanges(clubId: string, streamId: string): MaybeSecret<WoW.ClubMessageRange[]>;
  /** Get downloaded messages before (and including) the specified messageId limited by count. These are filtered by ignored players Secret: SecretInChatMessagingLockdown. */
  function GetMessagesBefore(clubId: string, streamId: string, newest: WoW.ClubMessageIdentifier, count: number): MaybeSecret<WoW.ClubMessageInfo[]>;
  /** Get downloaded messages in the given range. These are filtered by ignored players Secret: SecretInChatMessagingLockdown. */
  function GetMessagesInRange(clubId: string, streamId: string, oldest: WoW.ClubMessageIdentifier, newest: WoW.ClubMessageIdentifier): MaybeSecret<WoW.ClubMessageInfo[]>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetStreamInfo(clubId: string, streamId: string): MaybeSecret<WoW.ClubStreamInfo> | undefined;
  function GetStreamViewMarker(clubId: string, streamId: string): number | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetStreams(clubId: string): MaybeSecret<WoW.ClubStreamInfo[]>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetSubscribedClubs(): MaybeSecret<WoW.ClubInfo[]>;
  /** Get the existing tickets for this club. Call RequestTickets() to retrieve tickets from server. */
  function GetTickets(clubId: string): WoW.ClubTicketInfo[];
  function IsAccountMuted(clubId: string): boolean;
  /** Returns whether the given message is the first message in the stream, taking into account ignored messages Secret: SecretInChatMessagingLockdown. */
  function IsBeginningOfStream(clubId: string, streamId: string, messageId: WoW.ClubMessageIdentifier): MaybeSecret<boolean>;
  function IsEnabled(): boolean;
  function IsRestricted(): Enum.ClubRestrictionReason;
  function IsSubscribedToStream(clubId: string, streamId: string): boolean;
  /** Check kickableRoleIds privilege. */
  function KickMember(clubId: string, memberId: string): void;
  function LeaveClub(clubId: string): void;
  function RedeemTicket(ticketId: string): void;
  /** Request invitations for this club from server. Check canGetInvitation privilege. */
  function RequestInvitationsForClub(clubId: string): void;
  /** Call this when the user scrolls near the top of the message view, and more need to be displayed. The history will be downloaded backwards (newest to oldest). Secret: SecretInChatMessagingLockdown. */
  function RequestMoreMessagesBefore(clubId: string, streamId: string, messageId?: WoW.ClubMessageIdentifier, count?: number): MaybeSecret<boolean>;
  function RequestTicket(ticketId: string): void;
  /** Request tickets from server. Check canGetTicket privilege. */
  function RequestTickets(clubId: string): void;
  /** Check canRevokeOwnInvitation or canRevokeOtherInvitation */
  function RevokeInvitation(clubId: string, memberId: string): void;
  function SendBattleTagFriendRequest(guildClubId: string, memberId: string): void;
  function SendCharacterInvitation(clubId: string, character: string): void;
  /** Check the canSendInvitation privilege. */
  function SendInvitation(clubId: string, memberId: string): void;
  function SendMessage(clubId: string, streamId: string, message: string): void;
  function SendTitleFriendRequest(guildClubId: string, memberId: string): void;
  /** Only one stream can be set for auto-advance at a time. Focused streams will have their view times advanced automatically. */
  function SetAutoAdvanceStreamViewMarker(clubId: string, streamId: string): void;
  function SetAvatarTexture(texture: Texture, avatarId: number, clubType: Enum.ClubType): void;
  /** Check the canSetOwnMemberNote and canSetOtherMemberNote privileges. */
  function SetClubMemberNote(clubId: string, memberId: string, note: string): void;
  /** You can only be subscribed to 0 or 1 clubs for presence.  Subscribing to a new club automatically unsuscribes you to existing subscription. */
  function SetClubPresenceSubscription(clubId: string): void;
  function SetClubStreamNotificationSettings(clubId: string, settings: WoW.ClubStreamNotificationSetting[]): void;
  function SetCommunityID(communityID: number): void;
  function SetFavorite(clubId: string, isFavorite: boolean): void;
  function SetSocialQueueingEnabled(clubId: string, enabled: boolean): void;
  function ShouldAllowClubType(clubType: Enum.ClubType): boolean;
  function UnfocusAllStreams(unsubscribe: boolean): void;
  function UnfocusMembers(clubId: string): void;
  function UnfocusStream(clubId: string, streamId: string): void;
  function ValidateText(clubType: Enum.ClubType, text: string, clubFieldType: Enum.ClubFieldType): Enum.ValidateNameResult;
}
declare namespace C_ClubFinder {
  function ApplicantAcceptClubInvite(clubFinderGUID: string): void;
  function ApplicantDeclineClubInvite(clubFinderGUID: string): void;
  function CancelMembershipRequest(clubFinderGUID: string): void;
  function CheckAllPlayerApplicantSettings(): void;
  function ClearAllFinderCache(): void;
  function ClearClubApplicantsCache(): void;
  function ClearClubFinderPostingsCache(): void;
  function DoesPlayerBelongToClubFromClubGUID(clubFinderGUID: string): boolean;
  function GetClubFinderDisableReason(): Enum.ClubFinderDisableReason | undefined;
  function GetClubRecruitmentSettings(): WoW.ClubSettingsInfo;
  function GetClubTypeFromFinderGUID(clubFinderGUID: string): Enum.ClubFinderRequestType | undefined;
  function GetFocusIndexFromFlag(flags: number): number;
  function GetPlayerApplicantLocaleFlags(): number;
  function GetPlayerApplicantSettings(): WoW.ClubSettingsInfo;
  function GetPlayerClubApplicationStatus(clubFinderGUID: string): Enum.PlayerClubRequestStatus;
  function GetPlayerSettingsFocusFlagsSelectedCount(): number;
  function GetPostingIDFromClubFinderGUID(clubFinderGUID: string): number | undefined;
  function GetRecruitingClubInfoFromClubID(clubId: string): WoW.RecruitingClubInfo | undefined;
  function GetRecruitingClubInfoFromFinderGUID(clubFinderGUID: string): WoW.RecruitingClubInfo;
  function GetStatusOfPostingFromClubId(postingID: string): Enum.ClubFinderClubPostingStatusFlags[];
  function GetTotalMatchingCommunityListSize(): number;
  function GetTotalMatchingGuildListSize(): number;
  function HasAlreadyAppliedToLinkedPosting(clubFinderGUID: string): boolean;
  function HasPostingBeenDelisted(postingID: string): boolean;
  function IsCommunityFinderEnabled(): boolean;
  function IsEnabled(): boolean;
  function IsListingEnabledFromFlags(flags: number): boolean;
  function IsPostingBanned(postingID: string): boolean;
  function IsValidSearchString(name: string): boolean;
  function LookupClubPostingFromClubFinderGUID(clubFinderGUID: string, isLinkedPosting: boolean): void;
  function PlayerGetClubInvitationList(): WoW.RecruitingClubInfo[] | undefined;
  function PlayerRequestPendingClubsList(type: Enum.ClubFinderRequestType): void;
  function PlayerReturnPendingCommunitiesList(): WoW.RecruitingClubInfo[];
  function PlayerReturnPendingGuildsList(): WoW.RecruitingClubInfo[];
  function PostClub(clubId: string, itemLevelRequirement: number, name: string, description: string, avatarId: number, specs: number[], type: Enum.ClubFinderRequestType, crossFaction?: boolean): boolean;
  function RequestApplicantList(type: Enum.ClubFinderRequestType): void;
  function RequestClubsList(guildListRequested: boolean, searchString: string, specIDs: number[]): void;
  function RequestMembershipToClub(clubFinderGUID: string, comment: string, specIDs: number[]): void;
  function RequestNextCommunityPage(startingIndex: number, pageSize: number): void;
  function RequestNextGuildPage(startingIndex: number, pageSize: number): void;
  function RequestPostingInformationFromClubId(clubId: string): boolean;
  function RequestSubscribedClubPostingIDs(): void;
  function ResetClubPostingMapCache(): void;
  function RespondToApplicant(clubFinderGUID: string, playerGUID: string, shouldAccept: boolean, requestType: Enum.ClubFinderRequestType, playerName: string, forceAccept: boolean, reported?: boolean): void;
  function ReturnClubApplicantList(clubId: string): WoW.ClubFinderApplicantInfo[];
  function ReturnMatchingCommunityList(): WoW.RecruitingClubInfo[];
  function ReturnMatchingGuildList(): WoW.RecruitingClubInfo[];
  function ReturnPendingClubApplicantList(clubId: string): WoW.ClubFinderApplicantInfo[];
  function SendChatWhisper(clubFinderGUID: string, playerGUID: string, applicantType: Enum.ClubFinderRequestType, name: string): void;
  function SetAllRecruitmentSettings(value: number): void;
  function SetPlayerApplicantLocaleFlags(localeFlags: number): void;
  function SetPlayerApplicantSettings(index: number, checked: boolean): void;
  function SetRecruitmentLocale(locale: number): void;
  function SetRecruitmentSettings(index: number, checked: boolean): void;
  function ShouldShowClubFinder(): boolean;
}
declare namespace C_ColorOverrides {
  function ClearColorOverrides(): void;
  function GetColorForQuality(quality: Enum.ItemQuality): any;
  function GetColorOverrideInfo(overrideType: Enum.ColorOverride): WoW.ColorOverrideInfo | undefined;
  function GetDefaultColorForQuality(quality: Enum.ItemQuality): any;
  function RemoveColorOverride(overrideType: Enum.ColorOverride): void;
  function SetColorOverride(overrideType: Enum.ColorOverride, color: any): void;
}
declare namespace C_ColorUtil {
  /** Converts an unpacked HSL color to HSV. */
  function ConvertHSLToHSV(hslH: number, hslS: number, hslL: number): LuaMultiReturn<[number, number, number]>;
  /** Converts an unpacked HSV color to HSL. */
  function ConvertHSVToHSL(hsvH: number, hsvS: number, hsvV: number): LuaMultiReturn<[number, number, number]>;
  /** Converts an unpacked HSV color to RGB. */
  function ConvertHSVToRGB(hsvH: number, hsvS: number, hsvV: number): LuaMultiReturn<[number, number, number]>;
  /** Converts an unpacked RGB color to HSV. For achromatic inputs, the returned hue will be -1. */
  function ConvertRGBToHSV(rgbR: number, rgbG: number, rgbB: number): LuaMultiReturn<[number, number, number]>;
  /** Generates a hex color code suitable for use in text color code markup. */
  function GenerateTextColorCode(color: any): string;
  /** Wraps a given string with color code markup. */
  function WrapTextInColor(text: MaybeSecret<string>, color: any): string;
  /** Wraps a given string with color code markup. */
  function WrapTextInColorCode(text: MaybeSecret<string>, textColorCode: MaybeSecret<string>): string;
}
declare namespace C_CombatAudioAlert {
  function AddToKnownTargetingList(unit: string): MaybeSecret<boolean>;
  function GetCategoryVoice(category: Enum.CombatAudioAlertCategory): number;
  function GetCategoryVolume(category: Enum.CombatAudioAlertCategory): number;
  function GetFormatSetting(unit: Enum.CombatAudioAlertUnit, alertType: Enum.CombatAudioAlertType): number;
  function GetSpeakerSpeed(): number;
  function GetSpecSetting(setting: Enum.CombatAudioAlertSpecSetting): number;
  function GetThrottle(throttleType: Enum.CombatAudioAlertThrottle): number;
  function IsEnabled(): boolean;
  function RemoveFromKnownTargetingList(unit: string): MaybeSecret<boolean>;
  function SetCategoryVoice(category: Enum.CombatAudioAlertCategory, newVal: number): boolean;
  function SetCategoryVolume(category: Enum.CombatAudioAlertCategory, newVal: number): boolean;
  function SetFormatSetting(unit: Enum.CombatAudioAlertUnit, alertType: Enum.CombatAudioAlertType, newVal: number): boolean;
  function SetSpeakerSpeed(newVal: number): boolean;
  function SetSpecSetting(setting: Enum.CombatAudioAlertSpecSetting, newVal: number): boolean;
  function SetThrottle(throttleType: Enum.CombatAudioAlertThrottle, newVal: number): boolean;
  function SpeakText(text: string, category: Enum.CombatAudioAlertCategory, allowOverlap?: boolean): number | undefined;
}
declare namespace C_CombatLog {
  function ApplyFilterSettings(filterSettings: any): void;
  function AreFilteredEventsEnabled(): boolean;
  function ClearEntries(): void;
  function DoesObjectMatchFilter(mask: Enum.CombatLogObject, flags: Enum.CombatLogObject): boolean;
  function GetEntryRetentionTime(): number;
  function GetMessageLimit(): number;
  function IsCombatLogRestricted(): boolean;
  function RefilterEntries(): void;
  function SetEntryRetentionTime(retentionTime: number): void;
  function SetFilteredEventsEnabled(enabled: boolean): void;
  function SetMessageLimit(messageLimit: number): void;
}
declare namespace C_CombatLogInternal {
  function GetCurrentEventInfo(): void;
}
declare namespace C_CombatLogSecure {
  function AddEventFilter(): void;
  function ClearEventFilters(): void;
  function CreateCombatLogMessage(message: string, colorR: number, colorG: number, colorB: number, order: Enum.CombatLogMessageOrder): void;
  function GetCurrentEntryInfo(): void;
  function GetCurrentEventInfo(): void;
  function GetEntryCount(ignoreFilter?: boolean): number;
  function SeekToNewestEntry(ignoreFilter?: boolean): boolean;
  function SeekToPreviousEntry(ignoreFilter?: boolean): boolean;
  function ShouldShowCurrentEntry(): boolean;
}
declare namespace C_CombatText {
  function GetActiveUnit(): string | undefined;
  /** Secret: SecretReturns. */
  function GetCurrentEventInfo(): void;
  function SetActiveUnit(unitToken: string): void;
}
declare namespace C_Commentator {
  function AddPlayerOverrideName(playerName: string, overrideName: string): void;
  function AddTrackedDefensiveAuras(spellIDs: number[]): void;
  function AddTrackedOffensiveAuras(spellIDs: number[]): void;
  function AreTeamsSwapped(): boolean;
  function AssignPlayerToTeam(playerName: string, teamName: string): void;
  function AssignPlayersToTeam(playerName: string[], teamName: string): void;
  function AssignPlayersToTeamInCurrentInstance(teamIndex: number, teamName: string): void;
  function CanUseCommentatorCheats(): boolean;
  function ClearCameraTarget(): void;
  function ClearFollowTarget(): void;
  function ClearLookAtTarget(lookAtIndex?: number): void;
  function EnterInstance(): void;
  function ExitInstance(): void;
  function FindSpectatedUnit(unitToken: string): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function FindTeamNameInCurrentInstance(teamIndex: number): string | undefined;
  function FindTeamNameInDirectory(playerNames: string[]): string | undefined;
  function FlushCommentatorHistory(): void;
  function FollowPlayer(factionIndex: number, playerIndex: number, forceInstantTransition?: boolean): void;
  function FollowUnit(token: string): void;
  function ForceFollowTransition(): void;
  function GetAdditionalCameraWeight(): LuaMultiReturn<[number, number]>;
  function GetAdditionalCameraWeightByToken(unitToken: string): number | undefined;
  function GetAllPlayerOverrideNames(): WoW.NameOverrideEntry[];
  function GetCamera(): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetCameraCollision(): boolean;
  function GetCameraPosition(): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetCombatEventInfo(): void;
  function GetCommentatorHistory(): WoW.CommentatorHistory;
  function GetCommentatorMatchDataState(): WoW.CommentatorMatchDataState;
  function GetCurrentMapID(): number | undefined;
  function GetDampeningPercent(): number;
  function GetDistanceBeforeForcedHorizontalConvergence(): number;
  function GetDurationToForceHorizontalConvergence(): number;
  function GetExcludeDistance(): number;
  function GetHardlockWeight(): number;
  function GetHorizontalAngleThresholdToSmooth(): number;
  function GetIndirectSpellID(trackedSpellID: number): number;
  function GetInstanceInfo(mapIndex: number, instanceIndex: number): LuaMultiReturn<[number | undefined, string | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetLookAtLerpAmount(): number;
  function GetMapInfo(mapIndex: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetMatchDuration(): number;
  function GetMaxNumPlayersPerTeam(): number;
  function GetMaxNumTeams(): number;
  function GetMode(): number;
  function GetMsToHoldForHorizontalMovement(): number;
  function GetMsToHoldForVerticalMovement(): number;
  function GetMsToSmoothHorizontalChange(): number;
  function GetMsToSmoothVerticalChange(): number;
  function GetNumMaps(): number;
  function GetNumPlayers(factionIndex: number): number | undefined;
  function GetOrCreateSeries(teamName1: string, teamName2: string): WoW.CommentatorSeries;
  function GetPlayerAuraInfo(teamIndex: number, playerIndex: number, spellID: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetPlayerAuraInfoByUnit(token: string, spellID: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetPlayerCooldownInfo(teamIndex: number, playerIndex: number, spellID: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetPlayerCooldownInfoByUnit(unitToken: string, spellID: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetPlayerCrowdControlInfo(teamIndex: number, playerIndex: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetPlayerCrowdControlInfoByUnit(token: string): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetPlayerData(teamIndex: number, playerIndex: number): WoW.CommentatorPlayerData | undefined;
  function GetPlayerFlagInfo(teamIndex: number, playerIndex: number): boolean;
  function GetPlayerFlagInfoByUnit(unitToken: string): boolean;
  function GetPlayerItemCooldownInfo(teamIndex: number, playerIndex: number, itemID: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetPlayerItemCooldownInfoByUnit(unitToken: string, itemID: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetPlayerOverrideName(originalName: string): string | undefined;
  function GetPlayerSpellCharges(teamIndex: number, playerIndex: number, spellID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetPlayerSpellChargesByUnit(unitToken: string, spellID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetPositionLerpAmount(): number;
  function GetSmoothFollowTransitioning(): boolean;
  function GetSoftlockWeight(): number;
  function GetSpeedFactor(): number;
  function GetStartLocation(mapID: number): any | undefined;
  function GetTeamColor(teamIndex: number): any;
  function GetTeamColorByUnit(unitToken: string): any;
  function GetTimeLeftInMatch(): number | undefined;
  function GetTrackedSpellID(indirectSpellID: number): number;
  function GetTrackedSpells(teamIndex: number, playerIndex: number, category: Enum.TrackedSpellCategory): LuaMultiReturn<[number[] | undefined, Enum.TrackedSpellsResult]>;
  function GetTrackedSpellsByUnit(unitToken: string, category: Enum.TrackedSpellCategory): LuaMultiReturn<[number[] | undefined, Enum.TrackedSpellsResult]>;
  function GetUnitData(unitToken: string): WoW.CommentatorUnitData;
  function GetWargameInfo(listID: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function HasTrackedAuras(token: string): LuaMultiReturn<[boolean, boolean]>;
  function IsSmartCameraLocked(): boolean;
  function IsSpectating(): boolean;
  function IsTrackedDefensiveAura(spellID: number): boolean;
  function IsTrackedOffensiveAura(spellID: number): boolean;
  function IsTrackedSpell(teamIndex: number, playerIndex: number, spellID: number, category: Enum.TrackedSpellCategory): boolean;
  function IsTrackedSpellByUnit(unitToken: string, spellID: number, category: Enum.TrackedSpellCategory): boolean;
  function IsUsingSmartCamera(): boolean;
  function LookAtPlayer(factionIndex: number, playerIndex: number, lookAtIndex?: number): void;
  function RemoveAllOverrideNames(): void;
  function RemovePlayerOverrideName(originalPlayerName: string): void;
  function RequestPlayerCooldownInfo(teamIndex: number, playerIndex: number): void;
  function ResetFoVTarget(): void;
  function ResetSeriesScores(teamName1: string, teamName2: string): void;
  function ResetSettings(): void;
  function ResetTrackedAuras(): void;
  /** Works the same as C_ChatInfo.SendAddonMessage but accepts secrets and is only allowed when outgoing addon comms are allowed (i.e. on tournament realms) */
  function SendAddonMessage(prefix: string, message: string, chatType?: string, target?: string): Enum.SendAddonMessageResult;
  /** Works the same as C_ChatInfo.SendAddonMessageLogged but accepts secrets and is only allowed when outgoing addon comms are allowed (i.e. on tournament realms) */
  function SendAddonMessageLogged(prefix: string, message: string, chatType?: string, target?: string): Enum.SendAddonMessageResult | undefined;
  function SetAdditionalCameraWeight(teamIndex: number, playerIndex: number, weight: number): void;
  function SetAdditionalCameraWeightByToken(unitToken: string, weight: number): void;
  function SetBlocklistedAuras(spellIDs: number[]): void;
  function SetBlocklistedCooldowns(specID: number, spellIDs: number[]): void;
  function SetBlocklistedItemCooldowns(itemIDs: number[]): void;
  function SetCamera(xPos: number, yPos: number, zPos: number, yaw: number, pitch: number, roll: number, fov: number): void;
  function SetCameraCollision(collide: boolean): void;
  function SetCameraPosition(xPos: number, yPos: number, zPos: number, snapToLocation: boolean): void;
  function SetCheatsEnabled(enableCheats: boolean): void;
  function SetCommentatorHistory(history: WoW.CommentatorHistory): void;
  function SetDistanceBeforeForcedHorizontalConvergence(distance: number): void;
  function SetDurationToForceHorizontalConvergence(ms: number): void;
  function SetExcludeDistance(excludeDistance: number): void;
  function SetFollowCameraSpeeds(elasticSpeed: number, minSpeed: number): void;
  function SetHardlockWeight(weight: number): void;
  function SetHorizontalAngleThresholdToSmooth(angle: number): void;
  function SetLookAtLerpAmount(amount: number): void;
  function SetMapAndInstanceIndex(mapIndex: number, instanceIndex: number): void;
  function SetMouseDisabled(disabled: boolean): void;
  function SetMoveSpeed(newSpeed: number): void;
  function SetMsToHoldForHorizontalMovement(ms: number): void;
  function SetMsToHoldForVerticalMovement(ms: number): void;
  function SetMsToSmoothHorizontalChange(ms: number): void;
  function SetMsToSmoothVerticalChange(ms: number): void;
  function SetPositionLerpAmount(amount: number): void;
  function SetRequestedDebuffCooldowns(specID: number, spellIDs: number[]): void;
  function SetRequestedDefensiveCooldowns(specID: number, spellIDs: number[]): void;
  function SetRequestedItemCooldowns(itemIDs: number[]): void;
  function SetRequestedOffensiveCooldowns(specID: number, spellIDs: number[]): void;
  function SetSeriesScore(teamName1: string, teamName2: string, scoringTeamName: string, score: number): void;
  function SetSeriesScores(teamName1: string, teamName2: string, score1: number, score2: number): void;
  function SetSmartCameraLocked(locked: boolean): void;
  function SetSmoothFollowTransitioning(enabled: boolean): void;
  function SetSoftlockWeight(weight: number): void;
  function SetSpeedFactor(factor: number): void;
  function SetTargetHeightOffset(offset: number): void;
  function SetUseSmartCamera(useSmartCamera: boolean): void;
  function SnapCameraLookAtPoint(): void;
  function SpellUsesItemCharges(spellID: number): boolean;
  function StartWargame(listID: number, teamSize: number, tournamentRules: boolean, teamOneCaptain: string, teamTwoCaptain: string): void;
  function SwapTeamSides(): void;
  function ToggleCheats(): void;
  function UpdateMapInfo(targetPlayer?: string): void;
  function UpdatePlayerInfo(): void;
  function ZoomIn(): void;
  function ZoomIn_Position(zoomAmount?: number): void;
  function ZoomOut(): void;
  function ZoomOut_Position(zoomAmount?: number): void;
}
declare namespace C_ConfigurationWarnings {
  function GetConfigurationWarningSeen(configurationWarning: Enum.ConfigurationWarning): boolean;
  function GetConfigurationWarningString(configurationWarning: Enum.ConfigurationWarning): string | undefined;
  function GetConfigurationWarnings(includeSeenWarnings?: boolean): Enum.ConfigurationWarning[];
  function SetConfigurationWarningSeen(configurationWarning: Enum.ConfigurationWarning): void;
}
declare namespace C_ConsoleScriptCollection {
  function GetCollectionDataByID(collectionID: number): WoW.ConsoleScriptCollectionData | undefined;
  function GetCollectionDataByTag(collectionTag: string): WoW.ConsoleScriptCollectionData | undefined;
  function GetElements(collectionID: number): WoW.ConsoleScriptCollectionElementData[];
  function GetScriptData(consoleScriptID: number): WoW.ConsoleScriptData;
}
declare namespace C_Container {
  function CalculateTotalNumberOfFreeBagSlots(): number;
  function ContainerIDToInventoryID(containerID: Enum.BagIndex): number | undefined;
  function ContainerRefundItemPurchase(containerIndex: Enum.BagIndex, slotIndex: number, isEquipped?: boolean): void;
  function GetBackpackAutosortDisabled(): boolean;
  function GetBackpackSellJunkDisabled(): boolean;
  function GetBagName(bagIndex: Enum.BagIndex): string;
  function GetBagSlotFlag(bagIndex: Enum.BagIndex, flag: Enum.BagSlotFlags): boolean;
  function GetBankAutosortDisabled(): boolean;
  function GetContainerFreeSlots(containerIndex: Enum.BagIndex): number[] | undefined;
  function GetContainerItemCooldown(containerIndex: Enum.BagIndex, slotIndex: number): LuaMultiReturn<[number, number, number]>;
  function GetContainerItemDurability(containerIndex: Enum.BagIndex, slotIndex: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetContainerItemEquipmentSetInfo(containerIndex: Enum.BagIndex, slotIndex: number): LuaMultiReturn<[boolean, string]>;
  function GetContainerItemID(containerIndex: Enum.BagIndex, slotIndex: number): number | undefined;
  function GetContainerItemInfo(containerIndex: Enum.BagIndex, slotIndex: number): WoW.ContainerItemInfo | undefined;
  function GetContainerItemLink(containerIndex: Enum.BagIndex, slotIndex: number): string;
  function GetContainerItemPurchaseCurrency(containerIndex: Enum.BagIndex, slotIndex: number, itemIndex: number, isEquipped: boolean): WoW.ItemPurchaseCurrency | undefined;
  function GetContainerItemPurchaseInfo(containerIndex: Enum.BagIndex, slotIndex: number, isEquipped: boolean): WoW.ItemPurchaseInfo | undefined;
  function GetContainerItemPurchaseItem(containerIndex: Enum.BagIndex, slotIndex: number, itemIndex: number, isEquipped: boolean): WoW.ItemPurchaseItem | undefined;
  function GetContainerItemQuestInfo(containerIndex: Enum.BagIndex, slotIndex: number): WoW.ItemQuestInfo;
  function GetContainerNumFreeSlots(bagIndex: Enum.BagIndex): LuaMultiReturn<[number, number | undefined]>;
  function GetContainerNumSlots(containerIndex: Enum.BagIndex): number;
  function GetInsertItemsLeftToRight(): boolean;
  function GetItemCooldown(itemID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetMaxArenaCurrency(): number;
  function GetSortBagsRightToLeft(): boolean;
  function HasContainerItem(containerIndex: Enum.BagIndex, slotIndex: number): boolean;
  function IsBattlePayItem(containerIndex: Enum.BagIndex, slotIndex: number): boolean;
  function IsContainerFiltered(containerIndex: Enum.BagIndex): boolean;
  function PickupContainerItem(containerIndex: Enum.BagIndex, slotIndex: number): void;
  function PlayerHasHearthstone(): number | undefined;
  function SetBackpackAutosortDisabled(disable: boolean): void;
  function SetBackpackSellJunkDisabled(disable: boolean): void;
  function SetBagPortraitTexture(texture: Texture, bagIndex: Enum.BagIndex): void;
  function SetBagSlotFlag(bagIndex: Enum.BagIndex, flag: Enum.BagSlotFlags, isSet: boolean): void;
  function SetBankAutosortDisabled(disable: boolean): void;
  function SetInsertItemsLeftToRight(enable: boolean): void;
  function SetItemSearch(searchString: string): void;
  function SetSortBagsRightToLeft(enable: boolean): void;
  function ShowContainerSellCursor(containerIndex: Enum.BagIndex, slotIndex: number): void;
  function SocketContainerItem(containerIndex: Enum.BagIndex, slotIndex: number): boolean;
  function SortAccountBankBags(): void;
  function SortBags(): void;
  function SortBank(bankType: Enum.BankType): void;
  function SortBankBags(): void;
  function SplitContainerItem(containerIndex: Enum.BagIndex, slotIndex: number, amount: number): void;
  function UseContainerItem(containerIndex: Enum.BagIndex, slotIndex: number, unitToken?: string, bankType?: Enum.BankType, reagentBankOpen?: boolean): void;
  function UseHearthstone(): boolean;
}
declare namespace C_ContentTracking {
  function GetBestMapForTrackable(trackableType: Enum.ContentTrackingType, trackableID: number, ignoreWaypoint?: boolean): LuaMultiReturn<[Enum.ContentTrackingResult, number | undefined]>;
  function GetCollectableSourceTrackingEnabled(): boolean;
  function GetCollectableSourceTypes(): Enum.ContentTrackingType[];
  function GetCurrentTrackingTarget(type: Enum.ContentTrackingType, id: number): LuaMultiReturn<[Enum.ContentTrackingTargetType | undefined, number | undefined]>;
  function GetEncounterTrackingInfo(journalEncounterID: number): WoW.EncounterTrackingInfo | undefined;
  function GetNextWaypointForTrackable(trackableType: Enum.ContentTrackingType, trackableID: number, uiMapID: number): LuaMultiReturn<[Enum.ContentTrackingResult, WoW.ContentTrackingMapInfo | undefined]>;
  function GetObjectiveText(targetType: Enum.ContentTrackingTargetType, targetID: number, includeHyperlinks?: boolean): string | undefined;
  function GetTitle(trackableType: Enum.ContentTrackingType, trackableID: number): string | undefined;
  function GetTrackablesOnMap(trackableType: Enum.ContentTrackingType, uiMapID: number): LuaMultiReturn<[Enum.ContentTrackingResult, WoW.ContentTrackingMapInfo[]]>;
  function GetTrackedIDs(trackableType: Enum.ContentTrackingType): number[];
  function GetVendorTrackingInfo(collectableEntryID: number): WoW.VendorTrackingInfo | undefined;
  function GetWaypointText(trackableType: Enum.ContentTrackingType, trackableID: number): string | undefined;
  /** If successful, returns if the trackable is either on your current map, or if we're able to determine a route to that map from your location via waypoints. */
  function IsNavigable(trackableType: Enum.ContentTrackingType, trackableID: number): LuaMultiReturn<[Enum.ContentTrackingResult, boolean]>;
  function IsTrackable(type: Enum.ContentTrackingType, id: number): boolean;
  function IsTracking(type: Enum.ContentTrackingType, id: number): boolean;
  function StartTracking(type: Enum.ContentTrackingType, id: number): Enum.ContentTrackingError | undefined;
  function StopTracking(type: Enum.ContentTrackingType, id: number, stopType: Enum.ContentTrackingStopType): void;
  function ToggleTracking(type: Enum.ContentTrackingType, id: number, stopType: Enum.ContentTrackingStopType): Enum.ContentTrackingError | undefined;
}
declare namespace C_ContributionCollector {
  function Close(): void;
  function Contribute(contributionID: number): void;
  function GetActive(): number;
  function GetAtlases(contributionID: number): string[];
  function GetBuffs(contributionID: number): number;
  function GetContributionAppearance(contributionID: number, contributionState: Enum.ContributionState): WoW.ContributionAppearance | undefined;
  function GetContributionCollectorsForMap(uiMapID: number): WoW.ContributionMapInfo[];
  function GetContributionResult(contributionID: number): Enum.ContributionResult;
  function GetDescription(contributionID: number): string;
  function GetManagedContributionsForCreatureID(creatureID: number): number;
  function GetName(contributionID: number): string;
  function GetOrderIndex(contributionID: number): number;
  function GetRequiredContributionCurrency(contributionID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetRequiredContributionItem(contributionID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetRewardQuestID(contributionID: number): number;
  function GetState(contributionID: number): LuaMultiReturn<[Enum.ContributionState, number, number | undefined, number]>;
  function HasPendingContribution(contributionID: number): boolean;
  function IsAwaitingRewardQuestData(contributionID: number): boolean;
}
declare namespace C_CooldownViewer {
  function GetCooldownViewerCategorySet(category: Enum.CooldownViewerCategory, allowUnlearned?: boolean): number[];
  function GetCooldownViewerCooldownInfo(cooldownID: number): WoW.CooldownViewerCooldown | undefined;
  function GetGroupBuffItems(): WoW.GroupBuffItem[];
  function GetLayoutData(): string;
  function GetValidAlertTypes(cooldownID: number): Enum.CooldownViewerAlertEventType[];
  function IsCooldownViewerAvailable(): LuaMultiReturn<[boolean, string]>;
  function SetLayoutData(data: string): void;
}
declare namespace C_CovenantCallings {
  function AreCallingsUnlocked(): boolean;
  function RequestCallings(): void;
}
declare namespace C_CovenantPreview {
  function CloseFromUI(): void;
  function GetCovenantInfoForPlayerChoiceResponseID(playerChoiceResponseID: number): WoW.CovenantPreviewInfo | undefined;
}
declare namespace C_CovenantSanctumUI {
  function CanAccessReservoir(): boolean;
  function CanDepositAnima(): boolean;
  function DepositAnima(): void;
  function EndInteraction(): void;
  function GetAnimaInfo(): LuaMultiReturn<[number, number]>;
  function GetCurrentTalentTreeID(): number | undefined;
  function GetFeatures(): WoW.CovenantSanctumFeatureInfo[];
  function GetRenownLevel(): number;
  function GetRenownLevels(covenantID: number): WoW.CovenantSanctumRenownLevelInfo[];
  function GetRenownRewardsForLevel(covenantID: number, renownLevel: number): WoW.CovenantSanctumRenownRewardInfo[];
  function GetSanctumType(): Enum.GarrTalentFeatureSubtype | undefined;
  function GetSoulCurrencies(): number[];
  function HasMaximumRenown(): boolean;
  function IsPlayerInRenownCatchUpMode(): boolean;
  function IsWeeklyRenownCapped(): boolean;
  function RequestCatchUpState(): void;
}
declare namespace C_Covenants {
  function GetActiveCovenantID(): number;
  function GetCovenantData(covenantID: number): WoW.CovenantData | undefined;
  function GetCovenantIDs(): number[];
}
declare namespace C_CraftingOrders {
  function AreOrderNotesDisabled(): boolean;
  function CalculateCraftingOrderPostingFee(skillLineAbilityID: number, orderType: Enum.CraftingOrderType, orderDuration: Enum.CraftingOrderDuration): number;
  function CanOrderSkillAbility(skillLineAbilityID: number): boolean;
  function CancelOrder(orderID: number): void;
  function ClaimOrder(orderID: number, profession: Enum.Profession): void;
  function CloseCrafterCraftingOrders(): void;
  function CloseCustomerCraftingOrders(): void;
  function FulfillOrder(orderID: number, crafterNote: string, profession: Enum.Profession): void;
  function GetClaimedOrder(): WoW.CraftingOrderInfo | undefined;
  function GetCrafterBuckets(): WoW.CraftingOrderBucketInfo[];
  function GetCrafterOrders(): WoW.CraftingOrderInfo[];
  function GetCraftingOrderTime(): number;
  function GetCustomerCategories(): WoW.CraftingOrderCustomerCategory[];
  function GetCustomerOptions(params: WoW.CraftingOrderCustomerSearchParams): WoW.CraftingOrderCustomerSearchResults;
  function GetCustomerOrders(): WoW.CraftingOrderInfo[];
  function GetDefaultOrdersSkillLine(): number | undefined;
  function GetMyOrders(): WoW.CraftingOrderInfo[];
  function GetNumFavoriteCustomerOptions(): number;
  function GetOrderClaimInfo(profession: Enum.Profession): WoW.CraftingOrderClaimsRemainingInfo;
  function GetPersonalOrdersInfo(): WoW.CraftingOrderPersonalOrdersInfo[];
  function HasFavoriteCustomerOptions(): boolean;
  function IsCustomerOptionFavorited(recipeID: number): boolean;
  function ListMyOrders(request: WoW.CraftingOrderRequestMyOrdersInfo): void;
  function OpenCrafterCraftingOrders(): void;
  function OpenCustomerCraftingOrders(): void;
  function OrderCanBeRecrafted(orderID: number): boolean;
  function ParseCustomerOptions(): void;
  function PlaceNewOrder(orderInfo: WoW.NewCraftingOrderInfo): void;
  function RejectOrder(orderID: number, crafterNote: string, profession: Enum.Profession): void;
  function ReleaseOrder(orderID: number, profession: Enum.Profession): void;
  function RequestCrafterOrders(request: WoW.CraftingOrderRequestInfo): void;
  function RequestCustomerOrders(request: WoW.CraftingOrderRequestInfo): void;
  function SetCustomerOptionFavorited(recipeID: number, favorited: boolean): void;
  function ShouldShowCraftingOrderTab(): boolean;
  function SkillLineHasOrders(skillLineID: number): boolean;
  function UpdateIgnoreList(): void;
}
declare namespace C_CreatureInfo {
  function GetClassInfo(classID: number): WoW.ClassInfo | undefined;
  function GetCreatureFamilyIDs(): number[];
  function GetCreatureFamilyInfo(creatureFamilyID: number): WoW.CreatureFamilyInfo | undefined;
  function GetCreatureID(creatureGUID: string): number | undefined;
  function GetCreatureTypeIDs(): number[];
  function GetCreatureTypeInfo(creatureTypeID: number): WoW.CreatureTypeInfo | undefined;
  function GetFactionInfo(raceID: number): WoW.FactionInfo | undefined;
  function GetRaceInfo(raceID: number): WoW.RaceInfo | undefined;
}
declare namespace C_CurrencyInfo {
  function CanTransferCurrency(currencyID: number): LuaMultiReturn<[boolean, Enum.AccountCurrencyTransferResult | undefined]>;
  function DoesCurrentFilterRequireAccountCurrencyData(): boolean;
  function DoesWarModeBonusApply(currencyID: number): LuaMultiReturn<[boolean | undefined, boolean | undefined]>;
  function ExpandCurrencyList(index: number, expand: boolean): void;
  function FetchCurrencyDataFromAccountCharacters(currencyID: number): WoW.CharacterCurrencyData[] | undefined;
  function FetchCurrencyTransferTransactions(): WoW.CurrencyTransferTransaction[];
  function GetAzeriteCurrencyID(): number;
  function GetBackpackCurrencyInfo(index: number): WoW.BackpackCurrencyInfo | undefined;
  function GetBasicCurrencyInfo(currencyType: number, quantity?: number): WoW.CurrencyDisplayInfo | undefined;
  function GetCoinIcon(amount: number): number;
  function GetCoinText(amount: number, separator?: string): string;
  function GetCoinTextureString(amount: number, fontHeight?: number): string;
  function GetCostToTransferCurrency(currencyID: number, quantity: number): number | undefined;
  function GetCurrencyContainerInfo(currencyType: number, quantity: number): WoW.CurrencyDisplayInfo | undefined;
  function GetCurrencyDescription(type: number): string;
  function GetCurrencyFilter(): Enum.CurrencyFilterType;
  function GetCurrencyIDFromLink(currencyLink: string): number;
  function GetCurrencyInfo(type: number): WoW.CurrencyInfo | undefined;
  function GetCurrencyInfoFromLink(link: string): WoW.CurrencyInfo | undefined;
  function GetCurrencyLink(type: number, amount?: number): string;
  function GetCurrencyListInfo(index: number): WoW.CurrencyInfo | undefined;
  function GetCurrencyListLink(index: number): string;
  function GetCurrencyListSize(): number;
  function GetDragonIslesSuppliesCurrencyID(): number;
  /** Gets the faction ID for currency that is immediately converted into reputation with that faction instead. */
  function GetFactionGrantedByCurrency(currencyID: number): number | undefined;
  function GetMaxTransferableAmountFromQuantity(currencyID: number, requestedQuantity: number): number | undefined;
  function GetPlayerCurrencyCategoryInfo(categoryID: number, includeAccountWide?: boolean): WoW.PlayerCurrencyCategoryInfo;
  function GetWarResourcesCurrencyID(): number;
  function IsAccountCharacterCurrencyDataReady(): boolean;
  function IsAccountTransferableCurrency(currencyID: number): boolean;
  function IsAccountWideCurrency(currencyID: number): boolean;
  function IsCurrencyContainer(currencyID: number, quantity: number): boolean;
  function IsCurrencyTransferInProgress(): boolean;
  function IsCurrencyTransferTransactionDataReady(): boolean;
  function PickupCurrency(type: number): void;
  function PlayerHasMaxQuantity(currencyID: number): boolean;
  function PlayerHasMaxWeeklyQuantity(currencyID: number): boolean;
  function RequestCurrencyDataForAccountCharacters(): void;
  function RequestCurrencyFromAccountCharacter(sourceCharacterGUID: string, currencyID: number, quantity: number): void;
  function SetCurrencyBackpack(index: number, backpack: boolean): void;
  function SetCurrencyBackpackByID(currencyType: number, backpack: boolean): void;
  function SetCurrencyFilter(filterType: Enum.CurrencyFilterType): void;
  function SetCurrencyUnused(index: number, unused: boolean): void;
}
declare namespace C_Cursor {
  function GetCursorItem(): any | undefined;
}
declare namespace C_CurveUtil {
  /** Returns a new color curve object with no assigned points. */
  function CreateColorCurve(): LuaColorCurveObject;
  /** Returns a new curve object with no assigned points. */
  function CreateCurve(): LuaCurveObject;
  /** Evaluates a potentially-secret boolean value and returns a color. */
  function EvaluateColorFromBoolean(boolean: MaybeSecret<boolean>, valueIfTrue: any, valueIfFalse: any): any;
  /** Evaluates a potentially-secret boolean value and returns a single color component (eg. alpha). */
  function EvaluateColorValueFromBoolean(boolean: MaybeSecret<boolean>, valueIfTrue: MaybeSecret<number>, valueIfFalse: MaybeSecret<number>): number;
  function EvaluateGameCurve(curveID: number, x: number): number;
}
declare namespace C_DamageMeter {
  /** Returns a list of combat sessions currently being tracked. */
  function GetAvailableCombatSessions(): WoW.DamageMeterAvailableCombatSession[];
  /** Returns the data for the player's combat session with the specified ID. Secret: SecretWhenInCombat. */
  function GetCombatSessionFromID(sessionID: number, type: Enum.DamageMeterType): MaybeSecret<WoW.DamageMeterCombatSession>;
  /** Returns the data for the player's current combat session. Secret: SecretWhenInCombat. */
  function GetCombatSessionFromType(sessionType: Enum.DamageMeterSessionType, type: Enum.DamageMeterType): MaybeSecret<WoW.DamageMeterCombatSession>;
  /** Returns the data for a single source (unit) in the player's current combat session with the specified ID. Secret: SecretWhenInCombat. */
  function GetCombatSessionSourceFromID(sessionID: number, type: Enum.DamageMeterType, sourceGUID?: string, sourceCreatureID?: number): MaybeSecret<WoW.DamageMeterCombatSessionSource>;
  /** Returns the data for a single source (unit) in the player's current combat session. Secret: SecretWhenInCombat. */
  function GetCombatSessionSourceFromType(sessionType: Enum.DamageMeterSessionType, type: Enum.DamageMeterType, sourceGUID?: string, sourceCreatureID?: number): MaybeSecret<WoW.DamageMeterCombatSessionSource>;
  /** Returns the amount of time a combat session has lasted */
  function GetSessionDurationSeconds(sessionType: Enum.DamageMeterSessionType): number | undefined;
  /** Returns whether the player can enable and use the Damage Meter. */
  function IsDamageMeterAvailable(): LuaMultiReturn<[boolean, string]>;
  /** Clears the data for all the player's combat sessions. */
  function ResetAllCombatSessions(): void;
}
declare namespace C_DateAndTime {
  function AdjustTimeByDays(date: WoW.CalendarTime, days: number): WoW.CalendarTime;
  function AdjustTimeByMinutes(date: WoW.CalendarTime, minutes: number): WoW.CalendarTime;
  function AdjustTimeByMonths(date: WoW.CalendarTime, months: number): WoW.CalendarTime;
  function CompareCalendarTime(lhsCalendarTime: WoW.CalendarTime, rhsCalendarTime: WoW.CalendarTime): number;
  function GetCalendarTimeFromEpoch(epoch: number): WoW.CalendarTime;
  function GetCurrentCalendarTime(): WoW.CalendarTime;
  function GetSecondsUntilDailyReset(): number;
  function GetSecondsUntilWeeklyReset(): number;
  function GetServerTimeLocal(): number;
  function GetWeeklyResetStartTime(): number;
  function IsDayTime(): boolean;
}
declare namespace C_DeathInfo {
  function GetCorpseMapPosition(uiMapID: number): any | undefined;
  function GetDeathReleasePosition(uiMapID: number): any | undefined;
  function GetGraveyardsForMap(uiMapID: number): WoW.GraveyardMapInfo[];
  function GetSelfResurrectOptions(): WoW.SelfResurrectOption[] | undefined;
  function UseSelfResurrectOption(optionType: Enum.SelfResurrectOptionType, id: number): void;
}
declare namespace C_DeathRecap {
  function GetRecapEvents(recapID?: number): WoW.DeathRecapEventInfo[];
  function GetRecapLink(recapID?: number): string;
  /** Returns the max health for the unit that died in the provided death recap. */
  function GetRecapMaxHealth(recapID?: number): number;
  function HasRecapEvents(recapID?: number): boolean;
}
declare namespace C_DelvesUI {
  /** Returns the entrance tier information for the active Delve (via party data). Assumes only Delves use this type for now. */
  function GetActiveDelveTier(): WoW.TieredEntranceTierInfo;
  function GetCompanionInfoForActivePlayer(): number;
  function GetCreatureDisplayInfoForCompanion(companionID?: number): number;
  /** Given the spell ID for an owned curio and its rarity, return a spell link style hyperlink for the curio spell, since they aren't items when learned */
  function GetCurioLink(spellID: MaybeSecret<string | number>, rarity: Enum.CurioRarity): string;
  function GetCurioNodeForCompanion(curioType: Enum.CurioType, companionID?: number): number;
  function GetCurioRarityByTraitCondAccountElementID(traitCondAccountElementID: number): Enum.CurioRarity;
  function GetCurrentDelvesSeasonNumber(): number;
  function GetDelveEntranceBackgroundWidgetSetID(): number;
  function GetDelveEntranceDescriptionString(): string | undefined;
  function GetDelveEntranceHeaderString(): string | undefined;
  function GetDelveEntranceMapID(): number;
  function GetDelveEntranceTiers(): WoW.TieredEntranceTierInfo[];
  function GetDelveEntranceTitleString(): string | undefined;
  function GetDelvesAffixSpellsForSeason(): number[];
  function GetDelvesFactionForSeason(): number;
  /** Players must be at or above the min level + offset to enter Delves. This function returns that min level. */
  function GetDelvesMinRequiredLevel(): number | undefined;
  function GetFactionForCompanion(companionID?: number): number;
  function GetFlavorNodeForCompanion(companionID?: number): number;
  function GetFlavorNodeNameForCompanion(companionID?: number): string;
  function GetLockedTextForCompanion(companionID?: number): string;
  function GetModelSceneForCompanion(companionID?: number): number;
  function GetPlayerCompanionPDEID(companionID?: number): number | undefined;
  function GetRoleNodeForCompanion(companionID?: number): number;
  function GetRoleSubtreeForCompanion(roleType: Enum.CompanionRoleType, companionID?: number): number;
  function GetTieredEntranceOptionalAffixTraitTreeID(): number | undefined;
  function GetTieredEntrancePDEID(): number;
  function GetTieredEntranceType(): Enum.TieredEntranceType;
  function GetTraitTreeForCompanion(companionID?: number): number;
  function GetUnseenCuriosBySlotType(slotType: Enum.CompanionConfigSlotTypes, ownedCurioNodeIDs: number[]): number[];
  function GetWorldTierDifficultyForActivePlayer(): Enum.WorldTierDifficulty;
  function HasActiveDelve(): boolean;
  function HasActiveLFGLair(): boolean;
  function HasActiveLair(): boolean;
  function IsDelveEntranceTierEnabled(tier: number): LuaMultiReturn<[boolean, string | undefined]>;
  function IsEligibleForActiveDelveRewards(unit: string): boolean;
  function IsInLair(): boolean;
  function IsTraitTreeForCompanion(traitTreeID: number): boolean;
  /** Queries private party members to see what level they have unlocked for the Delve. Ineligible members are added to the tooltip of dropdown entries. */
  function RequestPartyEligibilityForDelveTiers(mapID: number): void;
  function SaveSeenCuriosBySlotType(slotType: Enum.CompanionConfigSlotTypes, ownedCurioNodeIDs: number[]): void;
  function SelectDelveEntranceTier(tier: number): void;
}
declare namespace C_Discord {
  function Authorize(): void;
  function GetDiscordChannelName(serverIndex: number, channelIndex: number): string;
  function GetDiscordUserID(): any;
  function GetDiscordUserName(userID: any): any;
  function GetDisplayNameType(): Enum.DiscordDisplayNameType;
  function GetGuildLinkStatus(): LuaMultiReturn<[boolean, string, string]>;
  function GetNumDiscordChannels(serverIndex: number): LuaMultiReturn<[number, boolean]>;
  function GetNumDiscordServers(): number;
  function GetServerLinkableChannels(index: number): void;
  function GetServerName(index: number): string;
  function GuildLink(serverIndex: number, channelIndex: number): void;
  function GuildUnlink(): void;
  function IsEnabled(): boolean;
  function IsGuildChannelLinked(): boolean;
  function IsGuildSettingSet(setting: Enum.DiscordGuildSettings): boolean;
  function IsUserOAuthed(): boolean;
  function IsVoiceEnabled(): boolean;
  function RefreshAuth(): void;
  function SetGuildSetting(setting: Enum.DiscordGuildSettings, set: boolean): void;
  function UpdateDiscordServers(): void;
  function UpdateGuildLobby(): void;
}
declare namespace C_DurationUtil {
  /** Creates a zero duration container that can represent a time span. */
  function CreateDuration(): LuaDurationObject;
  /** Creates a duration text binding, which automatically updates a font string with formatted text derived from a duration object. */
  function CreateDurationTextBinding(): any;
  /** Creates a manually driven time source for use with duration objects. */
  function CreateManualClock(): LuaDurationManualClock;
}
declare namespace C_DyeColor {
  function GetAllDyeColorCategories(): number[];
  function GetAllDyeColors(ownedColorsOnly?: boolean): number[];
  function GetDyeColorCategoryInfo(dyeColorCategoryID: number): WoW.DyeColorCategoryDisplayInfo | undefined;
  function GetDyeColorInfo(dyeColorID: number): WoW.DyeColorDisplayInfo | undefined;
  function GetDyeColorsForItem(itemLinkOrID: string | number): number[];
  function GetDyeColorsForItemLocation(itemLocation: any): number[];
  function GetDyeColorsInCategory(dyeColorCategory: number, ownedColorsOnly?: boolean): number[];
  /** True if the player owns any of the consumable item used to apply the specified dye */
  function IsDyeColorOwned(dyeColorID: number): boolean;
}
declare namespace C_EditMode {
  function ConvertLayoutInfoToString(layoutInfo: WoW.EditModeLayoutInfo): string;
  function ConvertStringToLayoutInfo(layoutInfoAsString: string): WoW.EditModeLayoutInfo | undefined;
  function GetAccountSettings(): WoW.EditModeSettingInfo[];
  function GetEditModeDefaultLayout(): number;
  function GetLayouts(): WoW.EditModeLayouts;
  function IsValidLayoutName(name: string): boolean;
  function OnEditModeExit(): void;
  function OnLayoutAdded(addedLayoutIndex: number, activateNewLayout: boolean, isLayoutImported: boolean): void;
  function OnLayoutDeleted(deletedLayoutIndex: number): void;
  function SaveLayouts(saveInfo: WoW.EditModeLayouts): void;
  function SetAccountSetting(setting: Enum.EditModeAccountSetting, value: number): void;
  function SetActiveLayout(activeLayout: number): void;
}
declare namespace C_EncodingUtil {
  function CompressString(source: string, method?: Enum.CompressionMethod, level?: Enum.CompressionLevel): string | undefined;
  function DecodeBase64(source: string, variant?: Enum.Base64Variant): string | undefined;
  function DecodeHex(source: string): string | undefined;
  function DecompressString(source: string, method?: Enum.CompressionMethod): string | undefined;
  function DeserializeCBOR(source: string): any | undefined;
  function DeserializeJSON(source: string): any | undefined;
  function EncodeBase64(source: string, variant?: Enum.Base64Variant): string | undefined;
  function EncodeHex(source: string): string | undefined;
  function SerializeCBOR(value?: any, options?: WoW.CBORSerializationOptions): string;
  function SerializeJSON(value?: any, options?: WoW.JSONSerializationOptions): string;
}
declare namespace C_EncounterEvents {
  /** Returns any custom color override applied for an encounter event. */
  function GetEventColor(encounterEventID: number, trigger: Enum.EncounterEventColorTrigger): any | undefined;
  /** Returns information about an encounter event. */
  function GetEventInfo(encounterEventID: number): WoW.EncounterEventInfo | undefined;
  /** Returns a list of all encounter event IDs. */
  function GetEventList(): number[];
  /** Returns information on a custom sound file to be played when an encounter event trigger occurs. */
  function GetEventSound(encounterEventID: number, trigger: Enum.EncounterEventSoundTrigger): WoW.EncounterEventSoundInfo | undefined;
  /** Returns true if an encounter event record with a specified ID exists. */
  function HasEventInfo(encounterEventID: number): boolean;
  /** Plays any registered custom sound file for a given encounter event trigger. */
  function PlayEventSound(encounterEventID: number, trigger: Enum.EncounterEventSoundTrigger): number;
  /** Sets a custom color override for an encounter event. This can be used to colorize text or timer bars individually. */
  function SetEventColor(encounterEventID: number, trigger: Enum.EncounterEventColorTrigger, color?: any): void;
  /** Sets a custom sound file to be played when an encounter event trigger occurs. */
  function SetEventSound(encounterEventID: number, trigger: Enum.EncounterEventSoundTrigger, sound?: WoW.EncounterEventSoundInfo): void;
}
declare namespace C_EncounterJournal {
  function GetBaseDifficultyID(difficultyID: number): number;
  function GetDungeonEntrancesForMap(uiMapID: number): WoW.DungeonEntranceMapInfo[];
  function GetEncounterJournalLink(linkType: Enum.JournalLinkTypes, ID: number, displayText: string, difficultyID: number): string;
  function GetEncountersOnMap(uiMapID: number): WoW.EncounterJournalMapEncounterInfo[];
  /** GameMap as opposed to UIMap since we use a mapID not a uiMapID. */
  function GetInstanceForGameMap(mapID: number): number | undefined;
  function GetLootInfo(id: number): WoW.EncounterJournalItemInfo;
  function GetLootInfoByIndex(index: number, encounterIndex?: number): WoW.EncounterJournalItemInfo | undefined;
  /** Represents the icon indices for this EJ section.  An icon index can be used to arrive at texture coordinates for specific encounter types, e.g.: EncounterJournal_SetFlagIcon */
  function GetSectionIconFlags(sectionID: number): number[] | undefined;
  function GetSectionInfo(sectionID: number): WoW.EncounterJournalSectionInfo | undefined;
  function GetSlotFilter(): Enum.ItemSlotFilterType;
  function InitalizeSelectedTier(): void;
  function InstanceHasDifficultyID(difficultyID: number): boolean;
  function InstanceHasLoot(instanceID?: number): boolean;
  function IsEncounterComplete(journalEncounterID: number): boolean;
  function OnClose(): void;
  function OnOpen(): void;
  function ResetSlotFilter(): void;
  function SetPreviewMythicPlusLevel(level: number): void;
  function SetPreviewPvpTier(tier: number): void;
  function SetSlotFilter(filterSlot: Enum.ItemSlotFilterType): void;
  function SetTab(tabIdx: number): void;
  function StartArathiRPE(): void;
}
declare namespace C_EncounterTimeline {
  /** Adds a predefined set of events to the timeline for display in Edit Mode. */
  function AddEditModeEvents(): number;
  /** Adds a custom event to the timeline. */
  function AddScriptEvent(eventInfo: WoW.EncounterTimelineScriptEventRequest): number;
  /** Cancels all custom timeline events, removing them from the timeline. */
  function CancelAllScriptEvents(): void;
  /** Removes all Edit Mode events from the timeline. */
  function CancelEditModeEvents(): void;
  /** Cancels a custom timeline event, removing it from the timeline. */
  function CancelScriptEvent(eventID: number): void;
  /** Finishes a custom timeline event, removing it from the timeline. */
  function FinishScriptEvent(eventID: number): void;
  /** Returns the current timestamp used for rendering the timeline display. */
  function GetCurrentTime(): number;
  /** Returns the current color used to render timeline event. Secret: SecretWhenEncounterEvent. */
  function GetEventColor(eventID: number, overrideTrigger?: Enum.EncounterEventColorTrigger): any;
  /** Returns the number of present events in the timeline by their source type. */
  function GetEventCountBySource(source: Enum.EncounterTimelineEventSource): number;
  /** Returns the duration at which timeline events will be highlighted for imminency. */
  function GetEventHighlightTime(): number;
  /** Returns information about a timeline event. This data is generally expected to be static for the lifetime of an event. Secret: SecretWhenEncounterEvent. */
  function GetEventInfo(eventID: number): MaybeSecret<WoW.EncounterTimelineEventInfo>;
  /** Returns an unsorted list of event IDs present in the timeline. */
  function GetEventList(): number[];
  /** Returns the current state of a timeline event. */
  function GetEventState(eventID: number): Enum.EncounterTimelineEventState;
  /** Returns the elapsed duration of a timeline event. */
  function GetEventTimeElapsed(eventID: number): number;
  /** Returns the remaining duration of a timeline event. */
  function GetEventTimeRemaining(eventID: number): number;
  /** Returns a Duration object that tracks the elapsed duration of a timeline event. This object tracks the range [0, duration] of the event and automatically pauses its progression based on event state. */
  function GetEventTimer(eventID: number): LuaDurationObject | undefined;
  /** Returns information about the position of an event on the timeline. */
  function GetEventTrack(eventID: number): LuaMultiReturn<[Enum.EncounterTimelineTrack, number | undefined]>;
  /** Returns a sorted list of event IDs present in the timeline from shortest to longest remaining durations, meeting the requirements of the specified filters. */
  function GetSortedEventList(maxEventCount?: number, maxEventDuration?: number, excludeTerminalStates?: boolean, excludeHiddenEvents?: boolean): number[];
  /** Returns information for a single timeline track. */
  function GetTrackInfo(track: Enum.EncounterTimelineTrack): WoW.EncounterTimelineTrackInfo;
  /** Returns information about all timeline tracks. */
  function GetTrackList(): WoW.EncounterTimelineTrackInfo[];
  /** Returns the maximum permitted event duration on a single timeline track. */
  function GetTrackMaxEventDuration(track: Enum.EncounterTimelineTrack): number;
  /** Returns the type of a single timeline track. */
  function GetTrackType(track: Enum.EncounterTimelineTrack): Enum.EncounterTimelineTrackType;
  /** Returns the current view type of the timeline. */
  function GetViewType(): Enum.EncounterTimelineViewType;
  /** Returns true if the timeline contains any events in the active state. */
  function HasActiveEvents(): boolean;
  /** Returns true if the timeline contains any events in any state. */
  function HasAnyEvents(): boolean;
  /** Returns true if the timeline contains any events in the paused state. */
  function HasPausedEvents(): boolean;
  /** Returns true if the timeline contains any events that are on visible tracks. */
  function HasVisibleEvents(): boolean;
  /** Returns true if the event is in a 'blocked' state, where the cast for this event may not occur due to encounter conditions not being met. */
  function IsEventBlocked(eventID: number): boolean;
  /** Returns true if the encounter timeline feature is available on this client. */
  function IsFeatureAvailable(): boolean;
  /** Returns true if the encounter timeline feature has been enabled by the player. This function will always return false if the feature is not available. */
  function IsFeatureEnabled(): boolean;
  /** Pauses a custom timeline event, hiding it from the timeline. A paused event can later be resumed to show it again, or canceled. */
  function PauseScriptEvent(eventID: number): void;
  /** Resumes a custom timeline event, showing it on the timeline again if it is currently paused. */
  function ResumeScriptEvent(eventID: number): void;
  /** Updates a given vector of texture objects to reference art assets for icons associated with an event. */
  function SetEventIconTextures(eventID: number, includeIcons: Enum.EncounterEventIconmask, textures: Texture[]): void;
  /** Changes the view type for the timeline. This adjusts track layouts to be more appropriate for a specific mode and optimizes event processing. */
  function SetViewType(viewType: Enum.EncounterTimelineViewType): void;
}
declare namespace C_EncounterWarnings {
  function GetColorForSeverity(severity: Enum.EncounterEventSeverity): any;
  function GetEditModeWarningInfo(severity: Enum.EncounterEventSeverity): WoW.EncounterWarningInfo;
  /** Returns true if custom sound alerts are allowed to play for hidden warning messages. */
  function GetPlayCustomSoundsWhenHidden(): boolean;
  function GetSoundKitForSeverity(severity: Enum.EncounterEventSeverity): number;
  /** Returns true if text messages for encounter events are allowed to be shown. */
  function GetWarningsShown(): boolean;
  function IsFeatureAvailable(): boolean;
  function IsFeatureEnabled(): boolean;
  function PlaySound(severity: Enum.EncounterEventSeverity): number | undefined;
  /** Controls whether custom sound alerts for encounter events are allowed to play for warning messages that are hidden. */
  function SetPlayCustomSoundsWhenHidden(play: boolean): void;
  /** Controls whether text messages for encounter events are allowed to be shown. */
  function SetWarningsShown(shown: boolean): void;
}
declare namespace C_EndOfMatchUI {
  function GetEndOfMatchDetails(): WoW.MatchDetails | undefined;
}
declare namespace C_EquipmentSet {
  function AssignSpecToEquipmentSet(equipmentSetID: number, specIndex: number): void;
  function CanUseEquipmentSets(): boolean;
  function ClearIgnoredSlotsForSave(): void;
  function CreateEquipmentSet(equipmentSetName: string, icon?: string): void;
  function DeleteEquipmentSet(equipmentSetID: number): void;
  function EquipmentSetContainsLockedItems(equipmentSetID: number): boolean;
  function GetEquipmentSetAssignedSpec(equipmentSetID: number): number | undefined;
  function GetEquipmentSetForSpec(specIndex: number): number | undefined;
  function GetEquipmentSetID(equipmentSetName: string): number | undefined;
  function GetEquipmentSetIDs(): number[];
  function GetEquipmentSetInfo(equipmentSetID: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, boolean | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetIgnoredSlots(equipmentSetID: number): boolean[] | undefined;
  function GetItemIDs(equipmentSetID: number): number[] | undefined;
  function GetItemLocations(equipmentSetID: number): number[] | undefined;
  function GetNumEquipmentSets(): number;
  function IgnoreSlotForSave(slot: number): void;
  function IsSlotIgnoredForSave(slot: number): boolean;
  function ModifyEquipmentSet(equipmentSetID: number, newName: string, newIcon?: string): void;
  function PickupEquipmentSet(equipmentSetID: number): void;
  function SaveEquipmentSet(equipmentSetID: number, icon?: string): void;
  function UnassignEquipmentSetSpec(equipmentSetID: number): void;
  function UnignoreSlotForSave(slot: number): void;
  function UseEquipmentSet(equipmentSetID: number): boolean;
}
declare namespace C_EventScheduler {
  /** Returns true if there are any events eligible to show for the player. */
  function CanShowEvents(): boolean;
  /** Clears reminder on a scheduled event. Must use endTime to identify which specific instance in the case of repeating ones. */
  function ClearReminder(eventKey: string): void;
  /** Returns the name of the continent with current events */
  function GetActiveContinentName(): string | undefined;
  /** Will try to figure out a UiMap for an areaPOI. */
  function GetEventUiMapID(areaPoiID: number): number | undefined;
  /** Will try to figure out a map zone name for an areaPOI */
  function GetEventZoneName(areaPoiID: number): string | undefined;
  /** Will request data from the server on a throttle */
  function GetOngoingEvents(): WoW.OngoingEventInfo[] | undefined;
  /** Will request data from the server on a throttle */
  function GetScheduledEvents(): WoW.ScheduledEventInfo[] | undefined;
  /** True if the server sent a list, even if the list had 0 events. */
  function HasData(): boolean;
  /** Returns whether there are any event reminders saved. Can include reminders that have expired since set and haven't gotten removed yet. Has to be called after cvars are loaded. */
  function HasSavedReminders(): boolean;
  /** Requests events from the server, subject to throttle */
  function RequestEvents(): void;
  /** Sets reminder on a scheduled event. Must use endTime to identify which specific instance in the case of repeating ones. */
  function SetReminder(eventKey: string): void;
}
declare namespace C_EventToastManager {
  function GetLevelUpDisplayToastsFromLevel(level: number): WoW.EventToastInfo[] | undefined;
  function GetNextToastToDisplay(): WoW.EventToastInfo | undefined;
  function RemoveCurrentToast(): void;
}
declare namespace C_EventUtils {
  function IsCallbackEvent(eventName: string): boolean;
  function IsEventValid(eventName: string): boolean;
}
declare namespace C_ExpansionTrial {
  function OnTrialLevelUpDialogClicked(): void;
  function OnTrialLevelUpDialogShown(): void;
}
declare namespace C_ExternalEventURL {
  function CanShow(): boolean;
  function HasURL(): boolean;
  function IsNew(): boolean;
  function LaunchURL(): void;
}
declare namespace C_Flyout {
  function FlyoutHasSpell(flyoutID: MaybeSecret<number>, spellID: MaybeSecret<number>): boolean | undefined;
  function GetFlyoutID(index: MaybeSecret<number>): number | undefined;
  function GetFlyoutInfo(flyoutID: MaybeSecret<number>): WoW.FlyoutInfo | undefined;
  function GetFlyoutSlotInfo(flyoutID: MaybeSecret<number>, slotIndex: MaybeSecret<number>): WoW.FlyoutSlotInfo | undefined;
  function GetFlyoutTexture(flyoutID: MaybeSecret<number>): number | undefined;
  function GetNumFlyouts(): number;
}
declare namespace C_FogOfWar {
  function GetFogOfWarForMap(uiMapID: number): number | undefined;
  function GetFogOfWarInfo(fogOfWarID: number): WoW.FogOfWarInfo | undefined;
}
declare namespace C_FrameManager {
  function GetFrameVisibilityState(frameType: Enum.UIFrameType): boolean;
}
declare namespace C_FriendList {
  function AddFriend(name: string, notes?: string): void;
  function AddIgnore(name: string): boolean;
  function AddOrDelIgnore(name: string): void;
  function AddOrRemoveFriend(name: string, notes: string): void;
  function DelIgnore(name: string): boolean;
  function DelIgnoreByIndex(index: number): void;
  function GetFriendInfo(name: string): WoW.FriendInfo | undefined;
  function GetFriendInfoByIndex(index: number): WoW.FriendInfo | undefined;
  function GetIgnoreName(index: number): string | undefined;
  function GetNumFriends(): number;
  function GetNumIgnores(): number;
  function GetNumOnlineFriends(): number;
  function GetNumWhoResults(): LuaMultiReturn<[number, number]>;
  function GetSelectedFriend(): number | undefined;
  function GetSelectedIgnore(): number | undefined;
  function GetWhoInfo(index: number): WoW.WhoInfo | undefined;
  function GetWhoRaceFilters(): WoW.WhoFilter[];
  function IsFriend(guid: string): boolean;
  function IsIgnored(token: string): boolean;
  function IsIgnoredByGuid(guid: string): boolean;
  function IsLegacyFriendSystemEnabled(): boolean;
  function IsOnIgnoredList(token: string): boolean;
  function RemoveFriend(name: string): boolean;
  function RemoveFriendByIndex(index: number): void;
  function SendWho(filter: string, origin?: number, filters?: WoW.SendWhoFilters): void;
  function SetFriendNotes(name: string, notes: string): boolean;
  function SetFriendNotesByIndex(index: number, notes: string): void;
  function SetSelectedFriend(index: number): void;
  function SetSelectedIgnore(index: number): void;
  function SetWhoToUi(whoToUi: boolean): void;
  function ShowFriends(): void;
  function SortWho(sorting: string, ascending?: boolean): void;
}
declare namespace C_GamePad {
  function AddSDLMapping(platform: Enum.ClientPlatformType, mapping: string): boolean;
  function ApplyConfigs(): void;
  function AxisIndexToConfigName(axisIndex: number): string | undefined;
  function ButtonBindingToIndex(bindingName: string): number | undefined;
  function ButtonIndexToBinding(buttonIndex: number): string | undefined;
  function ButtonIndexToConfigName(buttonIndex: number): string | undefined;
  function ClearLedColor(): void;
  function DeleteConfig(configID: WoW.GamePadConfigID): void;
  function GetActiveDeviceID(): number;
  function GetAllConfigIDs(): WoW.GamePadConfigID[];
  function GetAllDeviceIDs(): number[];
  function GetAllowHoverEventsWithFreeLook(): boolean;
  function GetCombinedDeviceID(): number;
  function GetConfig(configID: WoW.GamePadConfigID): WoW.GamePadConfig | undefined;
  function GetDeviceMappedState(deviceID?: number): WoW.GamePadMappedState | undefined;
  function GetDeviceRawState(deviceID: number): WoW.GamePadRawState | undefined;
  function GetLedColor(): any;
  function GetPowerLevel(deviceID?: number): Enum.GamePadPowerLevel;
  function IsEnabled(): boolean;
  function SetAllowHoverEventsWithFreeLook(enable: boolean): void;
  function SetConfig(config: WoW.GamePadConfig): void;
  function SetLedColor(color: any): void;
  function SetVibration(vibrationType: string, intensity: number): void;
  function StickIndexToConfigName(stickIndex: number): string | undefined;
  function StopVibration(): void;
}
declare namespace C_GameRules {
  function AccountHasSDEnabled(): boolean;
  function AutoConnectToGameModeRealm(gameModeRecordID: number): void;
  function DoesGameModeHavePromo(gameModeRecordID: number): boolean;
  function GetActiveGameMode(): any;
  function GetCurrentEventRealmQueues(): Enum.EventRealmQueues;
  function GetCurrentGameModeDisplayInfo(): WoW.GameModeDisplayInfo | undefined;
  function GetCurrentGameModeRecordID(): number;
  function GetDisplayedGameModeRecordIDAtIndex(displayIndex: number): number;
  function GetForeverExperiencePreset(): Enum.ForeverExperiencePreset | undefined;
  function GetGameModeDisplayInfoByRecordID(gameModeRecordID: number): WoW.GameModeDisplayInfo | undefined;
  function GetGameModeGlueScreenName(): string;
  function GetGameModePromoGlobalString(gameModeRecordID: number): string;
  /** Returns the numeric value specified in the Game Rule, multiplied by 0.1 for every decimal place requested */
  function GetGameRuleAsFloat(gameRule: any, decimalPlaces?: number): number;
  /** Returns the value specified in the Game Rule converted to a frame strata */
  function GetGameRuleAsFrameStrata(gameRule: any): string;
  function GetNumDisplayedGameModes(): number;
  function IsCharacterlessLoginActive(): boolean;
  function IsClassAllowedForGameMode(classID: number): boolean;
  function IsGameModeEnabled(gameModeRecordID: number): boolean;
  function IsGameRuleActive(gameRule: any): boolean;
  function IsHardcoreActive(): boolean;
  function IsMultiActionBarVisibilityForced(): boolean;
  /** Checks the game rule as well as nameplateShowSelf */
  function IsPersonalResourceDisplayEnabled(): boolean;
  function IsPlunderstorm(): boolean;
  function IsSDHDToggleEnabled(): boolean;
  function IsSelfFoundAllowed(): boolean;
  function IsStandard(): boolean;
  function IsWoWHack(): boolean;
  function SetForeverExperiencePresetPostLogin(preset: Enum.ForeverExperiencePreset): void;
  function SetForeverExperiencePresetPreLogin(preset: Enum.ForeverExperiencePreset): void;
  function SetSDHDToggleValue(setToSD: boolean, usageLocation: Enum.SdToggleUsageLocationUI): void;
}
declare namespace C_GamepadTargeting {
  function Disable(): boolean;
  function Enable(): void;
  function SetFilter(filter: Enum.GamepadTargetingFilters): void;
}
declare namespace C_GamepadUI {
  function GetFirstGamepadActionBarStorageSlotIndexForActiveStance(): number | undefined;
  function GetFirstGamepadActionStorageSlotIndex(): number;
  function GetFirstGamepadPetActionStorageSlotIndex(): number;
  function IsValidGamepadActionStorageSlotIndex(gamepadActionStorageSlotIndex: number): boolean;
  function IsValidGamepadPossessBarStorageSlotIndex(gamepadPossessBarStorageSlotIndex: number): boolean;
}
declare namespace C_Garrison {
  function AddFollowerToMission(missionID: number, followerID: any, boardIndex?: number): boolean;
  function GetAutoCombatDamageClassValues(): WoW.AutoCombatDamageClassString[];
  function GetAutoMissionBoardState(missionID: number): WoW.AutoMissionTargetingInfo[];
  function GetAutoMissionEnvironmentEffect(missionID: number): WoW.AutoMissionEnvironmentEffect | undefined;
  function GetAutoMissionTargetingInfo(missionID: number, followerID: any, casterBoardIndex: number): WoW.AutoMissionTargetingInfo[];
  function GetAutoMissionTargetingInfoForSpell(missionID: number, autoCombatSpellID: number, casterBoardIndex: number): WoW.AutoMissionTargetingInfo[];
  function GetAutoTroops(followerType: number): WoW.AutoCombatTroopInfo[];
  function GetCombatLogSpellInfo(autoCombatSpellID: number): WoW.AutoCombatSpellInfo | undefined;
  function GetCurrentCypherEquipmentLevel(): number;
  function GetCurrentGarrTalentTreeFriendshipFactionID(): number | undefined;
  function GetCurrentGarrTalentTreeID(): number | undefined;
  function GetCyphersToNextEquipmentLevel(): number | undefined;
  function GetFollowerAutoCombatSpells(garrFollowerID: any, followerLevel: number): LuaMultiReturn<[WoW.AutoCombatSpellInfo[] | undefined, WoW.AutoCombatSpellInfo | undefined]>;
  function GetFollowerAutoCombatStats(garrFollowerID: any): WoW.FollowerAutoCombatStatsInfo | undefined;
  function GetFollowerMissionCompleteInfo(followerID: any): WoW.FollowerMissionCompleteInfo;
  function GetGarrisonPlotsInstancesForMap(uiMapID: number): WoW.GarrisonPlotInstanceMapInfo[];
  function GetGarrisonTalentTreeCurrencyTypes(garrTalentTreeID: number): number | undefined;
  function GetGarrisonTalentTreeType(garrTalentTreeID: number): number;
  function GetMaxCypherEquipmentLevel(): number;
  function GetMissionCompleteEncounters(missionID: number): WoW.GarrisonEnemyEncounterInfo[];
  function GetMissionDeploymentInfo(missionID: number): WoW.MissionDeploymentInfo;
  function GetMissionEncounterIconInfo(missionID: number): WoW.MissionEncounterIconInfo;
  function GetTalentInfo(talentID: number): WoW.GarrisonTalentInfo;
  function GetTalentPointsSpentInTalentTree(garrTalentTreeID: number): number;
  function GetTalentTreeIDsByClassID(garrType: number, classID: number): number[] | undefined;
  function GetTalentTreeInfo(treeID: number): WoW.GarrisonTalentTreeInfo;
  function GetTalentTreeResetInfo(garrTalentTreeID: number): LuaMultiReturn<[number, WoW.GarrisonTalentCurrencyCostInfo[]]>;
  function GetTalentTreeTalentPointResearchInfo(garrTalentID: number, researchRank: number, garrTalentTreeID: number, talentPointIndex: number, isRespec: boolean): LuaMultiReturn<[number, WoW.GarrisonTalentCurrencyCostInfo[], number]>;
  function GetTalentUnlockWorldQuest(talentID: number): number | undefined;
  function HasAdventures(): boolean;
  function IsAtGarrisonMissionNPC(): boolean;
  function IsEnvironmentCountered(missionID: number): boolean;
  function IsFollowerOnCompletedMission(followerID: any): boolean;
  function IsLandingPageMinimapButtonVisible(garrType: number): boolean;
  function IsTalentConditionMet(talentID: number): LuaMultiReturn<[boolean, string | undefined]>;
  function RegenerateCombatLog(missionID: number): boolean;
  function RemoveFollowerFromMission(missionID: number, followerID: any, boardIndex?: number): void;
  function RushHealAllFollowers(followerType: number): void;
  function RushHealFollower(garrFollowerID: any): void;
  function SetAutoCombatSpellFastForward(state: boolean): void;
}
declare namespace C_GenericWidgetDisplay {
  function Acknowledge(): void;
  function Close(): void;
}
declare namespace C_Glue {
  function IsFirstLoadThisSession(): boolean;
  function IsOnGlueScreen(): boolean;
}
declare namespace C_GossipInfo {
  function CloseGossip(): void;
  function ForceGossip(): boolean;
  function GetActiveQuests(): WoW.GossipQuestUIInfo[];
  function GetAvailableQuests(): WoW.GossipQuestUIInfo[];
  function GetCompletedOptionDescriptionString(): string | undefined;
  function GetCustomGossipDescriptionString(): string | undefined;
  function GetFriendshipReputation(friendshipFactionID: number): WoW.FriendshipReputationInfo | undefined;
  function GetFriendshipReputationRanks(friendshipFactionID: number): WoW.FriendshipReputationRankInfo;
  function GetNumActiveQuests(): number;
  function GetNumAvailableQuests(): number;
  function GetOptionUIWidgetSetsAndTypesByOptionID(gossipOptionID: number): WoW.GossipOptionUIWidgetSetAndType[] | undefined;
  function GetOptions(): WoW.GossipOptionUIInfo[];
  function GetPoiForUiMapID(uiMapID: number): number | undefined;
  function GetPoiInfo(uiMapID: number, gossipPoiID: number): WoW.GossipPoiInfo | undefined;
  function GetText(): string;
  function RefreshOptions(): void;
  function SelectActiveQuest(optionID: number): void;
  function SelectAvailableQuest(optionID: number): void;
  function SelectOption(optionID: number, text?: string, confirmed?: boolean): void;
  function SelectOptionByIndex(optionID: number, text?: string, confirmed?: boolean): void;
}
declare namespace C_GuildBank {
  function IsGuildBankEnabled(): boolean;
}
declare namespace C_GuildInfo {
  function AreGuildEventsEnabled(): boolean;
  function CanEditOfficerNote(): boolean;
  function CanSpeakInGuildChat(): boolean;
  function CanViewOfficerNote(): boolean;
  function Demote(name: string): void;
  function Disband(): void;
  function GetGuildNewsInfo(index: number): WoW.GuildNewsInfo | undefined;
  function GetGuildRankOrder(guid: string): number;
  function GetGuildTabardInfo(unit?: string): WoW.GuildTabardInfo | undefined;
  function GetInfoText(): string;
  function GetMOTD(): string;
  function GetPreferredPlaySettings(): LuaMultiReturn<[boolean, number, number, number, number, number]>;
  function GetPreferredPlaySettingsFeatures(): LuaMultiReturn<[boolean, boolean]>;
  function GuildControlGetRankFlags(rankOrder: number): boolean[];
  function GuildRoster(): void;
  function Invite(name: string): void;
  function IsDiscordStreamSeparate(): boolean;
  function IsEncounterGuildNewsEnabled(): boolean;
  function IsGuildOfficer(): boolean;
  function IsGuildRankAssignmentAllowed(guid: string, rankOrder: number): boolean;
  function IsGuildReputationEnabled(): boolean;
  function Leave(): void;
  function MemberExistsByName(name: string): boolean;
  function Promote(name: string): void;
  function QueryGuildMemberRecipes(guildMemberGUID: string, skillLineID: number): void;
  function QueryGuildMembersForRecipe(skillLineID: number, recipeSpellID: number, recipeLevel?: number): number | undefined;
  function RemoveFromGuild(guid: string): void;
  function RequestGuildRename(desiredName: string): void;
  function RequestGuildRenameRefund(): void;
  function RequestPreferredPlaySettings(): boolean;
  function RequestRenameNameCheck(desiredName: string): void;
  function RequestRenameStatus(): boolean;
  function SetGuildRankOrder(guid: string, rankOrder: number): void;
  function SetInfoText(infoText: string): void;
  function SetLeader(name: string): void;
  function SetMOTD(motd: string): void;
  function SetNote(guid: string, note: string, isPublic: boolean): void;
  function SetPreferredPlaySettings(preferredLocaleID?: number, preferredDatacenterLocalityID?: number): boolean;
  function Uninvite(name: string): void;
}
declare namespace C_HeirloomInfo {
  function AreAllCollectionFiltersChecked(): boolean;
  function AreAllSourceFiltersChecked(): boolean;
  function HeirloomsAvailable(): boolean;
  function IsHeirloomSourceValid(source: number): boolean;
  function IsUsingDefaultFilters(): boolean;
  function SetAllCollectionFilters(checked: boolean): void;
  function SetAllSourceFilters(checked: boolean): void;
  function SetDefaultFilters(): void;
}
declare namespace C_HouseEditor {
  /** Attempts switch the House Editor to a specific House Editor mode */
  function ActivateHouseEditorMode(editMode: Enum.HouseEditorMode): Enum.HousingResult;
  /** Attempts to open the House Editor to the default House Editor mode */
  function EnterHouseEditor(): Enum.HousingResult;
  function GetActiveHouseEditorMode(): Enum.HouseEditorMode;
  /** Returns the availability state of the House Editor overall */
  function GetHouseEditorAvailability(): Enum.HousingResult;
  /** Returns the availability of a specific House Editor mode */
  function GetHouseEditorModeAvailability(editMode: Enum.HouseEditorMode): Enum.HousingResult;
  function GetHouseEditorPlayerType(): Enum.HouseEditorPlayerType;
  /** Returns whether the House Editor is active, in any mode */
  function IsHouseEditorActive(): boolean;
  /** Returns whether the specific House Editor mode is active */
  function IsHouseEditorModeActive(editMode: Enum.HouseEditorMode): boolean;
  /** Returns true if the HouseEditor currently able process mode availability and switching; May be false if not in a house or plot, or while waiting to get house settings back from the server */
  function IsHouseEditorStatusAvailable(): boolean;
  function LeaveHouseEditor(): void;
}
declare namespace C_HouseExterior {
  /** Cancels all in-progress editing of house exterior fixtures, which will deselect any active targets */
  function CancelActiveExteriorEditing(): void;
  function GetCoreFixtureOptionsInfo(coreFixtureType: Enum.HousingFixtureType): WoW.HousingCoreFixtureInfo | undefined;
  function GetCurrentHouseExteriorSize(): Enum.HousingFixtureSize | undefined;
  function GetCurrentHouseExteriorType(): LuaMultiReturn<[number | undefined, string | undefined]>;
  function GetHouseExteriorSizeOptions(): WoW.HouseExteriorSizeOptionsInfo | undefined;
  function GetHouseExteriorTypeOptions(): WoW.HouseExteriorTypeOptionsInfo | undefined;
  function GetSelectedFixturePointInfo(): WoW.HousingFixturePointInfo | undefined;
  function HasHoveredFixture(): boolean;
  function HasSelectedFixturePoint(): boolean;
  /** Returns true if any decor is attached to the specified core fixture type, OR any child fixtures attached to it; Will also return false if the type provided is not a core fixture type, or if not in Exterior Customization mode on an owned plot */
  function IsAnyDecorAttachedToCoreFixture(coreFixtureType: Enum.HousingFixtureType): boolean;
  /** Returns true if any decor is attached to the current House Exterior's door; Will also return false if not in Exterior Customization mode on an owned plot */
  function IsAnyDecorAttachedToDoor(): boolean;
  /** Returns true if any decor is attached to any component of the current House Exterior; Will also return false if not in House Exterior Customization mode on an owned Plot */
  function IsAnyDecorAttachedToHouseExterior(): boolean;
  /** Returns true if any decor is attached to the Fixture occupying the currently selected fixture point; Will also return false if no point is currently selected, or if there is currently no Fixture there */
  function IsAnyDecorAttachedToSelectedFixturePoint(): boolean;
  function IsExteriorDecorHidden(): boolean;
  function RemoveFixtureFromSelectedPoint(attachedDecorAction?: Enum.HousingFixtureDecorAction): void;
  function SelectCoreFixtureOption(fixtureID: number, attachedDecorAction?: Enum.HousingFixtureDecorAction): void;
  function SelectFixtureOption(fixtureID: number, attachedDecorAction?: Enum.HousingFixtureDecorAction): void;
  function SetExteriorDecorHidden(decorHidden: boolean): void;
  function SetHouseExteriorSize(size: Enum.HousingFixtureSize, attachedDecorAction?: Enum.HousingFixtureDecorAction): void;
  function SetHouseExteriorType(houseExteriorTypeID: number, attachedDecorAction?: Enum.HousingFixtureDecorAction): void;
}
declare namespace C_Housing {
  function AcceptNeighborhoodOwnership(): void;
  function CanEditCharter(): boolean;
  function CanTakeReportScreenshot(plotIndex: number): any;
  function CreateGuildNeighborhood(neighborhoodName: string): void;
  function CreateNeighborhoodCharter(neighborhoodName: string): void;
  function DeclineNeighborhoodOwnership(): void;
  function DoesFactionMatchNeighborhood(neighborhoodGUID: string): boolean;
  function EditNeighborhoodCharter(neighborhoodName: string): void;
  function GetCurrentHouseInfo(): WoW.HouseInfo | undefined;
  function GetCurrentHouseLevelFavor(houseGuid: string): void;
  function GetCurrentHouseRefundAmount(): number;
  function GetCurrentNeighborhoodGUID(): string | undefined;
  function GetHouseLevelFavorForLevel(level: number): number;
  function GetHouseLevelRewardsForLevel(level: number): void;
  function GetHousingAccessFlags(): any;
  function GetMaxHouseLevel(): number;
  function GetNeighborhoodTextureSuffix(neighborhoodGUID: string): string;
  function GetOthersOwnedHouses(playerGUID: string | undefined, bnetID: number | undefined, isInPlayersGuild: boolean): void;
  function GetPlayerOwnedHouses(): void;
  function GetTrackedHouseGuid(): string | undefined;
  function GetUIMapIDForNeighborhood(neighborhoodGuid: string): number | undefined;
  function GetVisitCooldownInfo(): WoW.SpellCooldownInfo | undefined;
  function HasHousingExpansionAccess(): boolean;
  function HouseFinderDeclineNeighborhoodInvitation(): void;
  function HouseFinderIgnoreNeighborhood(neighborhoodGuid: string): void;
  function HouseFinderRequestNeighborhoods(): void;
  function HouseFinderRequestReservationAndPort(neighborhoodGuid: string, plotID: number): void;
  function IsHousingMarketCartFullRemoveEnabled(): boolean;
  function IsHousingMarketEnabled(): boolean;
  function IsHousingMarketShopEnabled(): boolean;
  function IsHousingServiceEnabled(): boolean;
  function IsInsideHouse(): boolean;
  function IsInsideHouseOrPlot(): boolean;
  function IsInsideOwnedHouse(): boolean;
  function IsInsideOwnedHouseOrPlot(): boolean;
  function IsInsideOwnedPlot(): boolean;
  function IsInsidePlot(): boolean;
  function IsOnNeighborhoodMap(): boolean;
  function LeaveHouse(): void;
  function OnCharterConfirmationAccepted(): void;
  function OnCharterConfirmationClosed(): void;
  function OnCreateCharterNeighborhoodClosed(): void;
  function OnCreateGuildNeighborhoodClosed(): void;
  function OnHouseFinderClickPlot(plotID: number): void;
  function OnRequestSignatureClicked(): void;
  function OnSignCharterClicked(charterOwnerGUID: string): void;
  function RelinquishHouse(houseGuid: string): void;
  function RequestCurrentHouseInfo(): void;
  function RequestHouseFinderNeighborhoodData(neighborhoodGuid: string, neighborhoodName: string): void;
  function RequestPlayerCharacterList(): void;
  /** Resets all contents of the house, based on the provided scope; API restricted to ensure this can't be triggered without the player getting ample notice and confirmation */
  function ResetHouse(resetScope: Enum.HousingHouseScope): void;
  function ReturnAfterVisitingHouse(): void;
  function SaveHouseSettings(playerGUID: string, accessFlags: any): void;
  function SearchBNetFriendNeighborhoods(bnetName: string): boolean;
  function SearchBNetFriendNeighborhoodsByID(bnetID: number): boolean;
  function SetTrackedHouseGuid(trackedHouse?: string): void;
  function StartTutorial(): void;
  function TeleportHome(neighborhoodGUID: string, houseGUID: string, plotID: number): void;
  function TryRenameNeighborhood(neighborhoodName: string): void;
  function ValidateCreateGuildNeighborhoodSize(): void;
  function ValidateNeighborhoodName(neighborhoodName: string): void;
  function VisitHouse(neighborhoodGUID: string, houseGUID: string, plotID: number): void;
}
declare namespace C_HousingBasicMode {
  /** Cancels all in-progress editing of the selected target, which will reset any unsaved changes and deselect the active target; Un-placed decor will be returned to the house chest */
  function CancelActiveEditing(): void;
  /** Attempt to save the changes made to the currently selected decor instance */
  function CommitDecorMovement(): void;
  /** Attempt to save the changes made to the House Exterior's position within the plot */
  function CommitHouseExteriorPosition(): void;
  function FinishPlacingNewDecor(): void;
  /** Returns info for the placed decor instance currently being hovered, if there is one */
  function GetHoveredDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns info for the decor instance that's currently selected, if there is one */
  function GetSelectedDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns true if a decor instance is currently selected and being dragged */
  function IsDecorSelected(): boolean;
  /** When free place is enabled, collision checks while dragging decor/the house exterior are ignored */
  function IsFreePlaceEnabled(): boolean;
  function IsGridSnapEnabled(): boolean;
  function IsGridVisible(): boolean;
  /** Returns true if the house's exterior is currently being hovered */
  function IsHouseExteriorHovered(): boolean;
  /** Returns true if the house's exterior is currently selected and being moved */
  function IsHouseExteriorSelected(): boolean;
  /** Returns true if a placed decor instance is currently being hovered */
  function IsHoveringDecor(): boolean;
  function IsPlacingNewDecor(): boolean;
  /** Attempt to return the currently selected decor instance back to the house chest */
  function RemoveSelectedDecor(): void;
  /** Rotates the currently selected decor along a single axis; For wall decor, rotates such that the object stays flat against its current wall; For all other decor, rotates around the Z (vertical) axis */
  function RotateDecor(rotDegrees: number): void;
  /** Rotates the House Exterior around the Z (vertical) axis */
  function RotateHouseExterior(rotDegrees: number): void;
  /** Set whether free place is enabled; When free place is enabled, collision checks while dragging decor/the house exterior are ignored */
  function SetFreePlaceEnabled(freePlaceEnabled: boolean): void;
  function SetGridSnapEnabled(isGridSnapEnabled: boolean): void;
  function SetGridVisible(gridVisible: boolean): void;
  function StartPlacingNewDecor(catalogEntryVariantID: WoW.HousingCatalogEntryVariantID): void;
  function StartPlacingPreviewDecor(decorRecordID: number, bundleCatalogShopProductID?: number): void;
}
declare namespace C_HousingBlueprint {
  /** Returns true if the specific room is allowed to be exported */
  function CanExportRoom(roomGUID: string): boolean;
  /** Returns true if the player's current location is a valid place to attempt to export a specific kind of blueprint */
  function CanExportTypeFromCurrentLocation(type: Enum.HousingBlueprintType): boolean;
  /** Returns true if the player's current location is a valid place to attempt to import a specific kind of blueprint */
  function CanImportTypeFromCurrentLocation(type: Enum.HousingBlueprintType): boolean;
  /** Delete the specified owned blueprint; Listen for HousingBlueprintDeleteSuccess and HousingBlueprintDeleteFailure for results */
  function DeleteBlueprint(blueprintID: number): void;
  /** Saves out a new Blueprint of the specified type, using the specified name, if available, based on where the player is currently standing (see GetExportAvailability); Listen for HousingBlueprintExportSuccess and HousingBlueprintExportFailure for results */
  function ExportBlueprint(type: Enum.HousingBlueprintType, name: string): void;
  /** Saves out a new Blueprint of the specified room, using the specified name, if available (see GetExportAvailability); Listen for HousingBlueprintExportSuccess and HousingBlueprintExportFailure for results */
  function ExportRoomBlueprint(name: string, roomGUID: string): void;
  function GetBlueprintHyperlink(blueprintShareCode: string): string | undefined;
  /** Returns what type of Blueprint the specified code is for; Will return HousingBlueprintType.None if code is invalid; Does NOT check whether the shareCode actually matches up to a real valid Blueprint */
  function GetBlueprintTypeForCode(shareCode: string): Enum.HousingBlueprintType;
  /** Returns success if the player can currently export Blueprints, or a specific error type (ex: invalid location or permissions) */
  function GetExportAvailability(): Enum.HousingResult;
  /** Returns success if Blueprints as a feature is currently enabled and available */
  function GetFeatureAvailability(): Enum.HousingResult;
  /** Returns success if the player can currently import Blueprints, or a specific error type (ex: invalid location or permissions) */
  function GetImportAvailability(): Enum.HousingResult;
  /** Imports the specified blueprint, if available (see GetImportAvailability and CanImportTypeFromCurrentLocation); Listen for HousingBlueprintImportSuccess and HousingBlueprintImportFailure for results */
  function ImportBlueprint(shareCode: string): void;
  /** Returns true if the string matches the valid expected format for a Blueprint Share Code; Does NOT check whether the shareCode actually matches up to a real valid Blueprint */
  function IsShareCodeValid(shareCode: string): boolean;
  /** Rename the specified owned blueprint to the specified name; Listen for HousingBlueprintRenameSuccess and HousingBlueprintRenameFailure for results */
  function RenameBlueprint(blueprintID: number, newName: string): void;
  /** Request the full list of all of the player's Blueprints; This is async, either the HOUSING_BLUEPRINT_COLLECTION_RECEIVED or HOUSING_BLUEPRINT_COLLECTION_FAILURE event will eventually be fired as a result */
  function RequestBlueprintCollection(): void;
  /** Request the full contents of a specific Blueprint, in context of the current owned plot or house (if any); This is async as content info includes dynamic data from the server, either the HOUSING_BLUEPRINT_CONTENTS_RECEIVED or HOUSING_BLUEPRINT_CONTENTS_FAILURE event will eventually be fired as a result; Calling this again before a prior request has finished will cancel the prior request */
  function RequestBlueprintContents(shareCode: string): void;
  /** Request the full contents of a specific Blueprint, either in context of a specific owned House or plot, or explicitly outside of any specific context; Typically used to update missing requirement info from previously-retrieved contents; See RequestBlueprintContents for other notes */
  function RequestBlueprintContentsForContext(shareCode: string, optionalHouseGUID?: string): void;
  /** Start the process of importing a Room Blueprint. This will lead to Layout Mode being opened, so the player can then select an available door to attach the room to */
  function StartImportRoomBlueprint(shareCode: string): void;
  function UpdateBlueprintStringFromInput(inputShareCode: string): string | undefined;
}
declare namespace C_HousingCatalog {
  /** Creates a new instance of a HousingCatalog searcher; This can be used to asynchronously search/filter the HousingCatalog without affecting/being restricted by the filter state of other Housing Catalog UI displays */
  function CreateCatalogSearcher(): HousingCatalogSearcher;
  function DeletePreviewCartDecor(decorGUID: string): void;
  /** Attempt to delete the entry from storage */
  function DestroyEntry(entryVariantID: WoW.HousingCatalogEntryVariantID, destroyAll: boolean): void;
  function GetAllFilterTagGroups(): WoW.HousingCatalogFilterTagGroupInfo[];
  /** Returns variant info for all variants of a given catalog entry; Variants represent different visual modifications of the same base entry (ex: dyed versions) */
  function GetAllVariantInfosForEntry(entryID: WoW.HousingCatalogEntryID): WoW.HousingCatalogEntryVariantInfo[];
  function GetBundleInfo(bundleCatalogShopProductID: number): WoW.HousingBundleInfo | undefined;
  function GetCartSizeLimit(): number;
  /** If found, returns the names of the parent category and the specified subcategory */
  function GetCatalogCategoryAndSubcategoryNames(subcategoryID: number): LuaMultiReturn<[string | undefined, string | undefined]>;
  function GetCatalogCategoryInfo(categoryID: number): WoW.HousingCatalogCategoryInfo | undefined;
  function GetCatalogEntryInfo(entryID: WoW.HousingCatalogEntryID): WoW.HousingCatalogEntryInfo | undefined;
  function GetCatalogEntryInfoByItem(itemInfo: string | number): WoW.HousingCatalogEntryInfo | undefined;
  function GetCatalogEntryInfoByRecordID(entryType: Enum.HousingCatalogEntryType, recordID: number): WoW.HousingCatalogEntryInfo | undefined;
  function GetCatalogEntryRefundTimeStampByRecordID(entryType: Enum.HousingCatalogEntryType, recordID: number): number | undefined;
  function GetCatalogEntryVariantInfo(entryVariantID: WoW.HousingCatalogEntryVariantID): WoW.HousingCatalogEntryVariantInfo | undefined;
  function GetCatalogSubcategoryInfo(subcategoryID: number): WoW.HousingCatalogSubcategoryInfo | undefined;
  /** Returns the maximum total number of decor that can be in storage/in the house chest; Note that not all decor entries in storage count towards this limit (see GetDecorTotalOwnedCount) */
  function GetDecorMaxOwnedCount(): number;
  function GetDecorTotalOwnedCount(): LuaMultiReturn<[number, number]>;
  /** Returns the number of instances that can be to be destroyed in storage; These instances count towards the max storage limit */
  function GetDestroyableInstanceCount(entryVariantID: WoW.HousingCatalogEntryVariantID): number;
  function GetFeaturedBundles(): WoW.HousingBundleInfo[];
  function GetFeaturedSmallProducts(): WoW.HousingFeaturedSmallProductInfo[];
  /** Returns market info for a specific decor. This is decor-only for now but should be extended to support entry type and recordID generically */
  function GetMarketInfoForDecor(decorID: number): WoW.HousingMarketInfo | undefined;
  function HasFeaturedEntries(): boolean;
  function HousingMarketActionAddToCart(productID: number, withPreview: boolean): void;
  function HousingMarketActionClearCart(): void;
  function HousingMarketActionRemoveFromCart(productID: number): void;
  function HousingMarketActionViewBundle(productID: number): void;
  function HousingMarketActionViewInStore(productID: number): void;
  function IsPreviewCartItemShown(decorGUID: string): boolean;
  function PromotePreviewDecor(decorID: number, previewDecorGUID: string): boolean;
  function RequestHousingMarketInfoRefresh(): void;
  function RequestHousingMarketRefundInfo(): void;
  function SearchCatalogCategories(searchParams: WoW.HousingCategorySearchInfo): number[];
  function SearchCatalogSubcategories(searchParams: WoW.HousingCategorySearchInfo): number[];
  function SetPreviewCartItemShown(decorGUID: string, shown: boolean): void;
}
declare namespace C_HousingCleanupMode {
  function GetHoveredDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  function IsHoveringDecor(): boolean;
  function RemoveSelectedDecor(): void;
}
declare namespace C_HousingCustomizeMode {
  /** If a dyeable decor is selected, applies a specific dye color in a specific slot as a preview; See CommitDyesForSelectedDecor to actually save applied dye changes */
  function ApplyDyeToSelectedDecor(dyeSlotID: number, dyeColorID?: number): void;
  /** If a decor is selected that supports pets, applies a specific petID to be shown on that decor */
  function ApplyPetToSelectedDecor(petID: string | undefined, petBehavior: Enum.HousingPetBehaviorType): void;
  /** Attempt to apply a specific theme set (aka style) to all applicable room components in the current room */
  function ApplyThemeToRoom(themeSetID: number): void;
  /** Attempt to apply a specific theme set (aka style) to the currently selected room component only */
  function ApplyThemeToSelectedRoomComponent(themeSetID: number): void;
  /** Attempt to apply a specific wallpaper (aka material/texture) to all applicable room components in the current room */
  function ApplyWallpaperToAllWalls(roomComponentTextureRecID: number): void;
  /** Attempt to apply a specific wallpaper (aka material/texture) to the currently selected room component only */
  function ApplyWallpaperToSelectedRoomComponent(roomComponentTextureRecID: number): void;
  /** Cancels all in-progress editing of the selected target, which will reset any unapplied customization changes and deselect the active target */
  function CancelActiveEditing(): void;
  /** Clears all previewed dye changes on the selected decor; Does not clear any already saved dyes that were previously applied */
  function ClearDyesForSelectedDecor(): void;
  /** Deselect the currently selected room component, if there is one */
  function ClearTargetRoomComponent(): void;
  /** Attempt to save all previewed dye changes made to the selected decor */
  function CommitDyesForSelectedDecor(): boolean;
  /** Returns info for the placed decor instance currently being hovered, if there is one */
  function GetHoveredDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns info for the room component currently being hovered, if there is one */
  function GetHoveredRoomComponentInfo(): WoW.HousingRoomComponentInstanceInfo | undefined;
  /** If a dyeable decor instance is selected, returns how many dye slots would be cleared on applying all currently previewed dye changes */
  function GetNumDyesToRemoveOnSelectedDecor(): number;
  /** If a dyeable decor instance is selected, returns how many dye items would be spent on applying all currently previewed dye changes */
  function GetNumDyesToSpendOnSelectedDecor(): number;
  /** If a dyeable decor instance is selected, returns info structs for each new/changed dye currently being previewed */
  function GetPreviewDyesOnSelectedDecor(): WoW.PreviewDyeSlotInfo[];
  /** Returns a list of ids for the dyes most recently applied by the player, if any */
  function GetRecentlyUsedDyes(): number[];
  /** Returns a list of ids for the theme sets (aka styles) most recently applied by the player, if any */
  function GetRecentlyUsedThemeSets(): number[];
  /** Returns a list of ids for the wallpapers most recently applied by the player, if any */
  function GetRecentlyUsedWallpapers(): number[];
  /** Returns info for the decor instance that's currently selected, if there is one */
  function GetSelectedDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** If a decor is selected that supports pets, gets petID and behavior type from decor */
  function GetSelectedDecorPetInfo(): LuaMultiReturn<[string | undefined, Enum.HousingPetBehaviorType]>;
  /** Returns info for the currently selected room component, if there is one */
  function GetSelectedRoomComponentInfo(): WoW.HousingRoomComponentInstanceInfo | undefined;
  /** Returns the name of the specified theme set (aka style) if it exists */
  function GetThemeSetInfo(themeSetID: number): string | undefined;
  /** Get all wallpapers (aka materials/textures) available for the selected room component type, if any */
  function GetWallpapersForRoomComponentType(type: Enum.HousingRoomComponentType): WoW.RoomComponentWallpaper[];
  /** Returns true if a decor instance is currently selected for customization */
  function IsDecorSelected(): boolean;
  /** Returns true if the entry door of the house's exterior is currently being hovered */
  function IsHouseExteriorDoorHovered(): boolean;
  /** Returns true if a placed decor instance is currently being hovered */
  function IsHoveringDecor(): boolean;
  /** Returns true if a room component is currently being hovered */
  function IsHoveringRoomComponent(): boolean;
  /** Returns true if a room component is currently selected for customization */
  function IsRoomComponentSelected(): boolean;
  /** Check whether a specific room component supports a particular variant; What kind of id or enum 'variant' equates to is complicated, as it depends on the component type */
  function RoomComponentSupportsVariant(componentID: number, variant: number): boolean;
  /** Check whether a specific room component, within a specific room, supports a particular doorType */
  function RoomConnectionSupportsDoorType(roomGUID: string, componentID: number, newDoortype: Enum.HousingRoomComponentDoorType): boolean;
  /** Attempt to set a specific ceiling component, within a specific room, to a specific new ceiling type */
  function SetRoomComponentCeilingType(roomGUID: string, componentID: number, ceilingType: Enum.HousingRoomComponentCeilingType): void;
  /** Attempt to set a specific door component, within a specific room, to a specific new door type */
  function SetRoomComponentDoorType(roomGUID: string, componentID: number, newDoortype: Enum.HousingRoomComponentDoorType): void;
}
declare namespace C_HousingDecor {
  /** Returns true if any decor objects are placed in a given room */
  function AnyDecorPlacedInRoom(roomGUID: string): boolean;
  /** Cancels all in-progress editing of the selected target, which will reset any unsaved changes and deselect the active target */
  function CancelActiveEditing(): void;
  /** Attempt to save the changes made to the currently selected decor instance */
  function CommitDecorMovement(): void;
  function EnterPreviewState(): void;
  function ExitPreviewState(): void;
  /** Returns the interior and exterior max decor placement budgets for the current owned house interior or plot; Can be increased via house level */
  function GetAllMaxPlacementBudgets(): LuaMultiReturn<[number[] | undefined, number[] | undefined]>;
  /** Placed Decor List APIs currently restricted due to being potentially very expensive operations, may be reworked & opened up in the future */
  function GetAllPlacedDecor(): WoW.HousingDecorInstanceListEntry[];
  /** Returns how much of the interior and exterior placement budgets for the current owned house interior or plot's decor budget have been spent */
  function GetAllSpentPlacementBudgets(): LuaMultiReturn<[number[] | undefined, number[] | undefined]>;
  /** Returns pet name for the placed decor instance associated with the passed Decor GUID, if there is one */
  function GetDecorAssignedPetName(decorGUID: string): string | undefined;
  function GetDecorCanAttachPet(decorID: number): boolean;
  function GetDecorHyperlink(decorID: number): string | undefined;
  function GetDecorIcon(decorID: number): number | undefined;
  /** Returns info for the placed decor instance associated with the passed Decor GUID, if there is one */
  function GetDecorInstanceInfoForGUID(decorGUID: string): WoW.HousingDecorInstanceInfo | undefined;
  function GetDecorName(decorID: number): string | undefined;
  /** Returns info for the placed decor instance currently being hovered, if there is one */
  function GetHoveredDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns the max pet decor placement budget for the current owned house interior or plot */
  function GetMaxPetPlacementBudget(): number | undefined;
  /** Returns the max decor placement budget for the current owned house interior or plot; Can be increased via house level */
  function GetMaxPlacementBudget(): number | undefined;
  /** Returns the number of individual decor objects placed in the current house or plot; This is NOT the value used in placement budget calculations, see GetSpentPlacementBudget for that */
  function GetNumDecorPlaced(): number;
  function GetNumPreviewDecor(): number;
  /** Returns info for the placed decor instance that's currently selected, if there is one */
  function GetSelectedDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns how much of the current owned house interior or plot's pet decor placement budget has been spent */
  function GetSpentPetPlacementBudget(): number | undefined;
  /** Returns how much of the current owned house interior or plot's decor placement budget has been spent; Different kinds of decor take up different budget amounts, so this value isn't an individual decor count, see GetNumDecorPlaced for that */
  function GetSpentPlacementBudget(): number | undefined;
  /** Returns whether there's a max decor placement budget available and active for the current player, in the current house interior or plot */
  function HasMaxPlacementBudget(): boolean;
  /** Returns true if a placed decor instance is currently selected */
  function IsDecorSelected(): boolean;
  function IsGridVisible(): boolean;
  /** Returns true if the entry door of the house's exterior is currently being hovered */
  function IsHouseExteriorDoorHovered(): boolean;
  /** Returns true if the house's exterior is currently being hovered */
  function IsHouseExteriorHovered(): boolean;
  /** Returns true if a placed decor instance is currently being hovered */
  function IsHoveringDecor(): boolean;
  function IsModeDisabledForPreviewState(mode: Enum.HouseEditorMode): boolean;
  function IsPreviewState(): boolean;
  /** Placed Decor List APIs currently restricted due to being potentially very expensive operations, may be reworked & opened up in the future */
  function RemovePlacedDecorEntry(decorGUID: string): void;
  /** Attempt to return the currently selected decor instance back to the house chest */
  function RemoveSelectedDecor(): void;
  function SetGridVisible(gridVisible: boolean): void;
  /** Placed Decor List APIs currently restricted due to being potentially very expensive operations, may be reworked & opened up in the future */
  function SetPlacedDecorEntryHovered(decorGUID: string, hovered: boolean): void;
  /** Placed Decor List APIs currently restricted due to being potentially very expensive operations, may be reworked & opened up in the future */
  function SetPlacedDecorEntrySelected(decorGUID: string, selected: boolean): void;
}
declare namespace C_HousingExpertMode {
  /** Cancels all in-progress editing of the selected target, which will reset any unsaved changes and deselect the active target; Will not reset any already-applied changes */
  function CancelActiveEditing(): void;
  /** Attempt to save the changes made to the currently selected decor instance */
  function CommitDecorMovement(): void;
  /** Attempt to save the changes made to the House Exterior's position within the plot */
  function CommitHouseExteriorPosition(): void;
  /** Returns info for the placed decor instance currently being hovered, if there is one */
  function GetHoveredDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns the currently active Expert submode, if there is one */
  function GetPrecisionSubmode(): Enum.HousingPrecisionSubmode | undefined;
  /** Returns the type of restriction currently active on the submode; Will return HousingExpertSubmodeRestriction:None if submode is not currently restricted */
  function GetPrecisionSubmodeRestriction(subMode: Enum.HousingPrecisionSubmode): Enum.HousingExpertSubmodeRestriction;
  /** Returns info for the placed decor instance that's currently selected, if there is one */
  function GetSelectedDecorInfo(): WoW.HousingDecorInstanceInfo | undefined;
  /** Returns true if a placed decor instance is currently selected */
  function IsDecorSelected(): boolean;
  function IsGridVisible(): boolean;
  /** Returns true if the house's exterior is currently being hovered */
  function IsHouseExteriorHovered(): boolean;
  /** Returns true if the house's exterior is currently selected */
  function IsHouseExteriorSelected(): boolean;
  /** Returns true if a placed decor instance is currently being hovered */
  function IsHoveringDecor(): boolean;
  /** Attempt to return the currently selected decor instance back to the house chest */
  function RemoveSelectedDecor(): void;
  /** Reset the selected target's transform back to default values; This is NOT an undo, meaning it will completely reset the transform value to default, NOT just recently-made changes */
  function ResetPrecisionChanges(activeSubmodeOnly: boolean): void;
  /** In the rotation submode, swaps the selected axis to the next available one, in order of X -> Y -> Z (wrapping back around to X again, etc); If no axis is selected, selects the first available one, also in that order */
  function SelectNextRotationAxis(): void;
  function SetGridVisible(gridVisible: boolean): void;
  /** Sets a specific type of incremental change active or inactive; Whilever that type is active and target stays selected, incremental changes of that type will continue to be made every frame */
  function SetPrecisionIncrementingActive(incrementType: Enum.HousingIncrementType, active: boolean): void;
  /** Activate a specific Expert submode */
  function SetPrecisionSubmode(subMode: Enum.HousingPrecisionSubmode): void;
}
declare namespace C_HousingInspectMode {
  /** Enters inspect mode, enabling decor inspection */
  function EnterInspectMode(): void;
  /** Exits inspect mode, disabling decor inspection */
  function ExitInspectMode(): void;
  /** Returns the GUID of the decor instance currently being hovered, if there is one */
  function GetHoveredDecorGUID(): string;
  /** Returns true if a decor instance is currently being hovered in inspect mode */
  function IsHoveringDecor(): boolean;
  /** Returns true if the player is currently in inspect mode */
  function IsInInspectMode(): boolean;
}
declare namespace C_HousingLayout {
  function AnyRoomsOnFloor(floor: number): boolean;
  function CanSetViewedFloor(floor: number): boolean;
  function CancelActiveLayoutEditing(): void;
  function ConfirmStairChoice(choice?: Enum.HousingLayoutStairDirection): void;
  function DeselectFloorplan(): void;
  function DeselectRoomOrDoor(): void;
  function GetBaseRoomFloor(): number;
  function GetHighestOccupiedFloorIndex(): number;
  function GetLowestOccupiedFloorIndex(): number;
  function GetNumActiveRooms(): number;
  /** Returns the max room placement budget for the current owned house's interior; Can be increased via house level */
  function GetRoomPlacementBudget(): number | undefined;
  /** Returns the guid of the interior room the player is standing in, or nil if not currently standing in one */
  function GetRoomPlayerIsIn(): string | undefined;
  function GetSelectedBlueprintFloorplan(): LuaMultiReturn<[number | undefined, string | undefined]>;
  /** If a door is selected, returns its component id and the guid of the room it belongs to; Otherwise returns nothing */
  function GetSelectedDoor(): LuaMultiReturn<[number | undefined, string | undefined]>;
  function GetSelectedFloorplan(): number | undefined;
  /** If a Room is selected, returns the room's guid; Otherwise returns nothing */
  function GetSelectedRoom(): string | undefined;
  function GetSelectedStairwellRoomCount(): number;
  /** Returns how much of the current owned house's room placement budget has been spent; Different kinds of rooms take up different budget amounts, so this value isn't an individual room count, see GetNumActiveRooms for that */
  function GetSpentPlacementBudget(): number | undefined;
  function GetViewedFloor(): number;
  /** Returns true if any room, door, or floorplan is currently selected or being dragged */
  function HasAnySelections(): boolean;
  /** Returns whether there's a max room placement budget available and active for the current player, in the current house's interior */
  function HasRoomPlacementBudget(): boolean;
  function HasSelectedBlueprintFloorplan(): boolean;
  /** Returns true if a door component is currently selected */
  function HasSelectedDoor(): boolean;
  function HasSelectedFloorplan(): boolean;
  /** Returns true if a room is selected, will NOT return true if a door is selected */
  function HasSelectedRoom(): boolean;
  function HasStairs(roomRecordID: number): boolean;
  function HasValidConnection(roomGUID: string, componentID: number, roomId: number): boolean;
  function IsBaseRoom(roomGUID: string): boolean;
  function IsDraggingRoom(): LuaMultiReturn<[boolean, boolean]>;
  /** Attempt to move the room currently being dragged to a specific connection point on a specific other room */
  function MoveDraggedRoom(sourceDoorIndex: number, destRoom: string, destDoorIndex: number): void;
  function MoveLayoutCamera(direction: Enum.HousingLayoutCameraDirection, isPressed: boolean): void;
  /** Attempt to return a previously placed room to the House Chest */
  function RemoveRoom(roomGUID: string): void;
  /** Returns true of the provided roomGUID is a stairwell. Returns false if roomGUID is invalid */
  function RoomHasStairs(roomGUID: string): boolean;
  /** Rotates either the currently dragged or currently selected room, if either exist */
  function RotateFocusedRoom(isLeft: boolean): void;
  /** Attempt to rotate an already placed room */
  function RotateRoom(roomGUID: string, isLeft: boolean): void;
  function SelectFloorplan(roomID: number): void;
  function SetViewedFloor(floor: number): void;
  function StartDrag(): void;
  function StopDrag(): void;
  function StopDraggingRoom(): void;
  function ZoomLayoutCamera(zoomIn: boolean): boolean;
}
declare namespace C_HousingNeighborhood {
  function CanReturnAfterVisitingHouse(): boolean;
  /** Only available when interacting with a bulletin board game object */
  function CancelInviteToNeighborhood(playerName: string): void;
  /** Only available when interacting with a bulletin board game object */
  function DemoteToResident(playerGUID: string): void;
  /** Only available when interacting with a cornerstone game object */
  function GetCornerstoneHouseInfo(): WoW.HouseInfo;
  /** Only available when interacting with a cornerstone game object */
  function GetCornerstoneNeighborhoodInfo(): WoW.NeighborhoodInfo;
  /** Only available when interacting with a cornerstone game object */
  function GetCornerstonePurchaseMode(): Enum.CornerstonePurchaseMode;
  function GetCurrentNeighborhoodTextureSuffix(): string;
  /** Only available when interacting with a cornerstone game object */
  function GetDiscountedMovePrice(): number;
  /** Only available when interacting with a cornerstone game object */
  function GetMoveCooldownTime(): number;
  function GetNeighborhoodMapData(): WoW.NeighborhoodPlotMapInfo[];
  function GetNeighborhoodName(): string;
  function GetNeighborhoodPlotName(plotIndex: number): string;
  /** Only available when interacting with a cornerstone game object */
  function GetPreviousHouseIdentifier(): string;
  /** Only available when interacting with a cornerstone game object */
  function HasPermissionToPurchase(): any;
  /** Only available when interacting with a bulletin board game object */
  function InvitePlayerToNeighborhood(playerName: string): void;
  function IsNeighborhoodManager(): boolean;
  function IsNeighborhoodOwner(): boolean;
  /** This returns true if the player is in a plot that is owned by another player */
  function IsPlayerInOtherPlayersPlot(): boolean;
  /** Only available when interacting with a cornerstone game object */
  function IsPlotAvailableForPurchase(): boolean;
  /** Only available when interacting with a cornerstone game object */
  function IsPlotOwnedByPlayer(): boolean;
  function OnBulletinBoardClosed(): void;
  function OnCornerstoneClosed(): void;
  /** Only available when interacting with a bulletin board game object */
  function PromoteToManager(playerGUID: string): void;
  function RequestNeighborhoodInfo(): void;
  /** Only available when interacting with a bulletin board game object */
  function RequestNeighborhoodRoster(): void;
  /** Only available when interacting with a bulletin board game object */
  function RequestPendingNeighborhoodInvites(): void;
  /** Only available when interacting with a bulletin board game object */
  function TransferNeighborhoodOwnership(playerGUID: string): void;
  /** Only available when interacting with a bulletin board game object */
  function TryEvictPlayer(plotID: number): void;
  /** Only available when interacting with a cornerstone game object */
  function TryMoveHouse(): void;
  /** Only available when interacting with a cornerstone game object */
  function TryPurchasePlot(): void;
}
declare namespace C_ImmersiveInteraction {
  function HasImmersiveInteraction(): boolean;
}
declare namespace C_IncomingSummon {
  function HasIncomingSummon(unit: string): boolean;
  function IncomingSummonStatus(unit: string): Enum.SummonStatus;
}
declare namespace C_InputInterfaceStyle {
  function GetCurrentStyle(): Enum.InputDeviceInterfaceType;
}
declare namespace C_InstanceEncounter {
  function IsEncounterInProgress(): boolean;
  function IsEncounterLimitingResurrections(): boolean;
  function IsEncounterSuppressingRelease(): boolean;
  function ShouldShowTimelineForEncounter(): boolean;
}
declare namespace C_InstanceLeaver {
  /** Returns whether the player is considered a leaver for repeatedly abandoning mythic+ groups. */
  function IsPlayerLeaver(): boolean;
}
declare namespace C_InterfaceFileManifest {
  function GetInterfaceArtFiles(): string[] | undefined;
}
declare namespace C_Intl {
  /** Compares two UTF-8 strings using the options specified on a collator. */
  function CompareStrings(left: MaybeSecret<string>, right: MaybeSecret<string>, strength: MaybeSecret<Enum.CollationStrength>): number | undefined;
  /** Creates a locale context object for locale-scoped internationalization operations. */
  function CreateLocaleContext(locale: string): LuaLocaleContext;
  /** Opens a break iterator for locating text boundaries in a specified locale. */
  function FindBreaks(text: MaybeSecret<string>, breakType: MaybeSecret<Enum.BreakType>): number[] | undefined;
  /** Creates a string search iterator using a collator and returns every match position. */
  function FindStringMatches(text: MaybeSecret<string>, pattern: MaybeSecret<string>, strength: MaybeSecret<Enum.CollationStrength>): number[] | undefined;
  /** Case-folds the characters in a string; case-folding is locale-independent and not context-sensitive. */
  function FoldCase(text: MaybeSecret<string>): string | undefined;
  /** Formats a double as a localized currency value using the provided ISO 4217 currency code. */
  function FormatCurrency(number: MaybeSecret<number>, currencyCode: MaybeSecret<string>): string | undefined;
  /** Formats Unix time as localized date text using locale date patterns, symbols, style, and optional time zone. */
  function FormatDate(unixTimeSeconds: MaybeSecret<number>, style: MaybeSecret<Enum.DateTimeStyle>, timeZone: MaybeSecret<string>): string | undefined;
  /** Formats Unix time as localized date and time text using locale patterns, symbols, styles, and optional time zone. */
  function FormatDateTime(unixTimeSeconds: MaybeSecret<number>, dateStyle: MaybeSecret<Enum.DateTimeStyle>, timeStyle: MaybeSecret<Enum.DateTimeStyle>, timeZone: MaybeSecret<string>): string | undefined;
  /** Formats a double with locale number formatting using locale symbols, grouping, and the selected non-currency style. */
  function FormatNumber(number: MaybeSecret<number>, style: MaybeSecret<Enum.NumberStyle>): string | undefined;
  /** Formats Unix time as localized time text using locale time patterns, symbols, style, and optional time zone. */
  function FormatTime(unixTimeSeconds: MaybeSecret<number>, style: MaybeSecret<Enum.DateTimeStyle>, timeZone: MaybeSecret<string>): string | undefined;
  /** Returns Unicode property values for the first code point in a string. */
  function GetCharacterProperties(text: MaybeSecret<string>): WoW.CharacterProperties | undefined;
  /** Returns the number of fraction digits that should be displayed for the given currency. */
  function GetCurrencyFractionDigits(currencyCode: MaybeSecret<string>): number | undefined;
  /** Returns the display name for a currency in the given locale. */
  function GetCurrencyName(currencyCode: MaybeSecret<string>, nameStyle: MaybeSecret<Enum.CurrencyNameStyle>): string | undefined;
  /** Gets the current locale used by C_Intl. */
  function GetCurrentLocale(): string;
  /** Gets a display name suitable for the specified locale. */
  function GetDisplayName(displayLocale: MaybeSecret<string>): string | undefined;
  /** Transforms a string into a collation sort key. */
  function GetSortKey(text: MaybeSecret<string>, strength: MaybeSecret<Enum.CollationStrength>): string | undefined;
  /** Tests if the string is normalized according to the specified normalization form. */
  function IsNormalized(text: MaybeSecret<string>, form: MaybeSecret<Enum.NormalizationForm>): boolean;
  /** Counts character break boundaries in UTF-8 text. */
  function Length(text: MaybeSecret<string>): number | undefined;
  /** Writes the normalized form of the source string to the destination string. */
  function Normalize(text: MaybeSecret<string>, form: MaybeSecret<Enum.NormalizationForm>): string | undefined;
  /** Parses an entire localized currency string into a double amount and ISO 4217 currency code. */
  function ParseCurrency(text: MaybeSecret<string>): WoW.CurrencyParseResult | undefined;
  /** Parses an entire localized number string into a double using the selected non-currency number formatter. */
  function ParseNumber(text: MaybeSecret<string>, style: MaybeSecret<Enum.NumberStyle>): number | undefined;
  /** Returns the keyword of the first plural rule that applies to a number. */
  function SelectPlural(number: MaybeSecret<number>, pluralType: MaybeSecret<Enum.PluralType>): string | undefined;
  /** Lowercases the characters in a string; casing is locale-dependent and context-sensitive. */
  function ToLower(text: MaybeSecret<string>): string | undefined;
  /** Titlecases a string using titlecase positions determined by the default Unicode algorithm. */
  function ToTitle(text: MaybeSecret<string>): string | undefined;
  /** Uppercases the characters in a string; casing is locale-dependent and context-sensitive. */
  function ToUpper(text: MaybeSecret<string>): string | undefined;
  /** Applies a locale transform to the current locale and returns the transformed locale string. */
  function TransformLocale(transform: MaybeSecret<Enum.LocaleTransform>): string | undefined;
  /** Opens a system transliterator by ID and transliterates the text in place. */
  function Transliterate(text: MaybeSecret<string>, transliteratorID: MaybeSecret<string>): string | undefined;
}
declare namespace C_InvasionInfo {
  /** Returns true if invasions are active in the same physical area as the player. */
  function AreInvasionsAvailable(): boolean;
  function GetInvasionForUiMapID(uiMapID: number): number | undefined;
  function GetInvasionInfo(invasionID: number): WoW.InvasionMapInfo | undefined;
  function GetInvasionTimeLeft(invasionID: number): number | undefined;
}
declare namespace C_IslandsQueue {
  function CloseIslandsQueueScreen(): void;
  function GetIslandDifficultyInfo(): WoW.IslandsQueueDifficultyInfo[];
  function GetIslandsMaxGroupSize(): number;
  function GetIslandsWeeklyQuestID(): number | undefined;
  function QueueForIsland(difficultyID: number): void;
  function RequestPreloadRewardData(questId: number): void;
}
declare namespace C_Item {
  function ActionBindsItem(): void;
  function BindEnchant(): void;
  function CanBeRefunded(itemLocation: any): boolean;
  function CanItemTransmogAppearance(itemLoc: any): LuaMultiReturn<[boolean, Enum.TransmogOutfitSlotError]>;
  function CanScrapItem(itemLoc: any): boolean;
  function CanViewItemPowers(itemLoc: any): boolean;
  function ConfirmBindOnUse(): void;
  function ConfirmDeleteItem(itemGUID: string): void;
  function ConfirmNoRefundOnUse(): void;
  function ConfirmOnUse(): void;
  function DeleteItem(itemGUID: string): void;
  function DoesItemContainSpec(itemInfo: string | number, classID: number, specID?: number): boolean;
  function DoesItemExist(emptiableItemLocation: any): boolean;
  function DoesItemExistByID(itemInfo: string | number): boolean;
  function DoesItemMatchBonusTreeReplacement(itemLoc: any): boolean;
  function DoesItemMatchSpellItemCondition(itemLoc: any): boolean;
  function DoesItemMatchTargetEnchantingSpell(itemLoc: any): boolean;
  function DoesItemMatchTrackJump(itemLoc: any): boolean;
  function DropItemOnUnit(unitGUID: string): void;
  function EndBoundTradeable(type: string): void;
  function EndRefund(type: number): void;
  function EquipItemByName(itemInfo: string | number, dstSlot?: number): void;
  function GetAppliedItemTransmogInfo(itemLoc: any): any | undefined;
  function GetBaseItemTransmogInfo(itemLoc: any): any | undefined;
  function GetCurrentItemLevel(itemLocation: any): number | undefined;
  function GetCurrentItemTransmogInfo(itemLoc: any): any | undefined;
  function GetDelvePreviewItemLink(itemID: number, context: any): string | undefined;
  function GetDelvePreviewItemQuality(itemID: number, context: any): Enum.ItemQuality;
  function GetDetailedItemLevelInfo(itemInfo: string | number): LuaMultiReturn<[number | undefined, boolean | undefined, number | undefined]>;
  function GetFirstTriggeredSpellForItem(itemID: number, itemQuality: number): number | undefined;
  function GetItemChildInfo(itemInfo: string | number, slotID?: number): number[];
  function GetItemClassInfo(itemClassID: number): string;
  function GetItemConversionOutputIcon(itemLoc: any): number | undefined;
  function GetItemCooldown(itemInfo: string | number): LuaMultiReturn<[number, number, boolean]>;
  function GetItemCount(itemInfo: string | number, includeBank?: boolean, includeUses?: boolean, includeReagentBank?: boolean, includeAccountBank?: boolean): number;
  function GetItemCreationContext(itemInfo: string | number): LuaMultiReturn<[number, string]>;
  function GetItemFamily(itemInfo: string | number): number | undefined;
  function GetItemGUID(itemLocation: any): string;
  function GetItemGem(hyperlink: string, index: number): LuaMultiReturn<[string | undefined, string | undefined]>;
  function GetItemGemID(itemInfo: string | number, index: number): number | undefined;
  function GetItemID(itemLocation: any): number;
  function GetItemIDByGUID(itemGUID: string): number | undefined;
  function GetItemIDForItemInfo(itemInfo: string | number): number;
  function GetItemIcon(itemLocation: any): number | undefined;
  function GetItemIconByID(itemInfo: string | number): number | undefined;
  function GetItemInfo(itemInfo: string | number): LuaMultiReturn<[string | undefined, string | undefined, Enum.ItemQuality | undefined, number | undefined, number | undefined, string | undefined, string | undefined, number | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined, string | undefined]>;
  function GetItemInfoInstant(itemInfo: string | number): LuaMultiReturn<[number | undefined, string | undefined, string | undefined, string | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetItemInventorySlotInfo(inventorySlot: Enum.InventoryType): string;
  function GetItemInventorySlotKey(inventorySlot: Enum.InventoryType): string;
  function GetItemInventoryType(itemLocation: any): Enum.InventoryType | undefined;
  function GetItemInventoryTypeByID(itemInfo: string | number): Enum.InventoryType | undefined;
  function GetItemLearnTransmogSet(itemInfo: string | number): number | undefined;
  function GetItemLink(itemLocation: any): string | undefined;
  function GetItemLinkByGUID(itemGUID: string): string | undefined;
  function GetItemLocation(itemGUID: string): any | undefined;
  function GetItemMaxStackSize(itemLocation: any): number | undefined;
  function GetItemMaxStackSizeByID(itemInfo: string | number): number | undefined;
  function GetItemName(itemLocation: any): string | undefined;
  function GetItemNameByID(itemInfo: string | number): string | undefined;
  function GetItemNumAddedSockets(itemInfo: string | number): number;
  function GetItemNumSockets(itemInfo: string | number): number;
  function GetItemQuality(itemLocation: any): Enum.ItemQuality | undefined;
  function GetItemQualityByID(itemInfo: string | number): Enum.ItemQuality | undefined;
  function GetItemQualityColor(quality: Enum.ItemQuality): LuaMultiReturn<[number, number, number, string]>;
  function GetItemSetInfo(setID: number): string;
  function GetItemSpecInfo(itemInfo: string | number): number[] | undefined;
  function GetItemSpell(itemInfo: string | number): LuaMultiReturn<[string | undefined, number | undefined]>;
  function GetItemStatDelta(itemLink1: string, itemLink2: string): any | undefined;
  function GetItemStats(itemLink: string): any | undefined;
  function GetItemSubClassInfo(itemClassID: number, itemSubClassID: number): LuaMultiReturn<[string | undefined, boolean | undefined]>;
  function GetItemUniqueness(itemInfo: string | number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetItemUniquenessByID(itemInfo: string | number): LuaMultiReturn<[boolean | undefined, string | undefined, number | undefined, number | undefined]>;
  function GetItemUpgradeInfo(itemInfo: string | number): WoW.ItemUpgradeInfo | undefined;
  function GetLimitedCurrencyItemInfo(itemInfo: string | number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetSetBonusesForSpecializationByItemID(specID: number, itemID: number): number[] | undefined;
  function GetStackCount(itemLocation: any): number;
  function GetWeaponEnchantInfo(weaponSlot: Enum.WeaponSlot): WoW.WeaponEnchantInfo[];
  function IsAnimaItemByID(itemInfo: string | number): boolean;
  function IsArtifactPowerItem(itemInfo: string | number): boolean;
  function IsBound(itemLocation: any): boolean;
  /** You can use IsItemBindToAccountUntilEquip instead if the item is not in your inventory */
  function IsBoundToAccountUntilEquip(itemLocation: any): boolean;
  function IsConsumableItem(itemInfo: string | number): boolean;
  function IsCorruptedItem(itemInfo: string | number): boolean | undefined;
  function IsCosmeticItem(itemInfo: string | number): boolean | undefined;
  /** Returns whether the item is a consumable curio that can be applied to a delves companion. */
  function IsCurioItem(itemInfo: string | number): boolean | undefined;
  function IsCurrentItem(itemInfo: string | number): boolean;
  /** Returns whether the item is a consumable decor item. */
  function IsDecorItem(itemInfo: string | number): boolean | undefined;
  function IsDressableItemByID(itemInfo: string | number): boolean;
  function IsEquippableItem(itemInfo: string | number): boolean;
  function IsEquippedItem(itemInfo: string | number): boolean;
  function IsEquippedItemType(type: string): boolean;
  function IsHarmfulItem(itemInfo: string | number): boolean;
  function IsHelpfulItem(itemInfo: string | number): boolean;
  function IsItemBindToAccount(itemInfo: string | number): boolean;
  /** You can use IsBoundToAccountUntilEquip instead if the item exists in your inventory */
  function IsItemBindToAccountUntilEquip(itemInfo: string | number): boolean;
  function IsItemConduit(itemLoc: any): boolean;
  function IsItemConvertibleAndValidForPlayer(itemLoc: any): boolean;
  function IsItemCorrupted(itemLoc: any): boolean;
  function IsItemCorruptionRelated(itemLoc: any): boolean;
  function IsItemCorruptionResistant(itemLoc: any): boolean;
  function IsItemDataCached(itemLocation: any): boolean;
  function IsItemDataCachedByID(itemInfo: string | number): boolean;
  function IsItemGUIDInInventory(itemGUID: string): boolean;
  function IsItemInRange(itemInfo: string | number, targetToken: string): boolean | undefined;
  function IsItemKeystoneByID(itemInfo: string | number): boolean;
  function IsItemSpecificToPlayerClass(itemInfo: string | number): boolean;
  function IsLocked(itemLocation: any): boolean;
  /** Returns whether the item is a consumable relic  that can be applied to an artifact weapon. */
  function IsRelicItem(itemInfo: string | number): boolean | undefined;
  function IsUsableItem(itemInfo: string | number): LuaMultiReturn<[boolean, boolean]>;
  function ItemHasRange(itemInfo: string | number): boolean;
  function LockItem(itemLocation: any): void;
  function LockItemByGUID(itemGUID: string): void;
  function PickupItem(itemInfo: string | number): void;
  function ReplaceEnchant(): void;
  function ReplaceTradeEnchant(): void;
  function ReplaceTradeskillEnchant(): void;
  function RequestLoadItemData(itemLocation: any): void;
  function RequestLoadItemDataByID(itemInfo: string | number): void;
  function UnlockItem(itemLocation: any): void;
  function UnlockItemByGUID(itemGUID: string): void;
  function UseItemByName(itemInfo: string | number, target?: string): void;
}
declare namespace C_ItemInteraction {
  function ClearPendingItem(): void;
  function CloseUI(): void;
  function GetChargeInfo(): WoW.ItemInteractionChargeInfo;
  function GetItemConversionCurrencyCost(item: any): WoW.ConversionCurrencyCost;
  function GetItemInteractionInfo(): WoW.ItemInteractionFrameInfo | undefined;
  function GetItemInteractionSpellId(): number;
  function InitializeFrame(): void;
  function PerformItemInteraction(): void;
  function Reset(): void;
  function SetPendingItem(item?: any): boolean;
}
declare namespace C_ItemSocketInfo {
  function AcceptSockets(): void;
  function ClickSocketButton(index: number): void;
  function CloseSocketInfo(): void;
  function CompleteSocketing(): void;
  function GetCurrUIType(): Enum.ItemSocketInfoUIType;
  function GetExistingSocketInfo(index: number): LuaMultiReturn<[string | undefined, number | undefined, boolean]>;
  function GetExistingSocketLink(index: number): string | undefined;
  function GetNewSocketInfo(index: number): LuaMultiReturn<[string | undefined, number | undefined, boolean]>;
  function GetNewSocketLink(index: number): string | undefined;
  function GetNumSockets(): number;
  function GetSocketItemBoundTradeable(): boolean;
  function GetSocketItemInfo(): LuaMultiReturn<[string | undefined, number | undefined, Enum.ItemQuality]>;
  function GetSocketItemRefundable(): boolean;
  function GetSocketTypes(index: number): string | undefined;
  function HasBoundGemProposed(): boolean;
  function IsArtifactRelicItem(info: string | number): boolean;
}
declare namespace C_ItemUpgrade {
  function CanUpgradeItem(baseItem: any): boolean;
  function ClearItemUpgrade(): void;
  function CloseItemUpgrade(): void;
  function GetHighWatermarkForItem(itemInfo: string | number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetHighWatermarkForSlot(itemRedundancySlot: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetHighWatermarkSlotForItem(itemInfo: string | number): number | undefined;
  function GetItemHyperlink(): string | undefined;
  function GetItemUpgradeCurrentLevel(): LuaMultiReturn<[number | undefined, boolean | undefined]>;
  function GetItemUpgradeEffect(effectIndex: number, numUpgradeLevels?: number): LuaMultiReturn<[string | undefined, string | undefined]>;
  function GetItemUpgradeItemInfo(): WoW.ItemUpgradeItemInfo | undefined;
  function GetItemUpgradePvpItemLevelDeltaValues(numUpgradeLevels: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetNumItemUpgradeEffects(): number;
  function IsItemBound(): boolean;
  function SetItemUpgradeFromCursorItem(): void;
  function SetItemUpgradeFromLocation(itemToSet: any): void;
  function UpgradeItem(numUpgrades?: number): void;
}
declare namespace C_KeyBindings {
  function ActivateBindingContext(newContext: Enum.BindingContext): void;
  function DeactivateBindingContext(context: Enum.BindingContext): void;
  function GetBindingByKey(action: string, context?: Enum.BindingContext): string;
  function GetBindingContextForAction(action: string): Enum.BindingContext | undefined;
  function GetBindingIndex(action: string): number | undefined;
  function GetCustomBindingType(bindingIndex: number): Enum.CustomBindingType | undefined;
  function GetSearchTagsForAction(action: string): string[] | undefined;
  function GetTurnStrafeStyle(): Enum.TurnStrafeStyle;
  function IsBindingContextActive(context: Enum.BindingContext): boolean;
  /** Can only set to Modern or Legacy. */
  function SetTurnStrafeStyle(style: Enum.TurnStrafeStyle): void;
  function UpdateTurnStrafeBindingsForCharacter(): void;
}
declare namespace C_LFGInfo {
  function AreCrossFactionGroupQueuesAllowed(lfgDungeonID: number): boolean;
  function CanPlayerUseGroupFinder(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUseLFD(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUseLFR(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUsePVP(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUsePremadeGroup(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUseScenarioFinder(): LuaMultiReturn<[boolean, string]>;
  function ConfirmLfgExpandSearch(): void;
  function DoesActivePartyMeetPremadeLaunchCount(lfgDungeonID: number): boolean;
  function DoesCrossFactionQueueRequireFullPremade(lfgDungeonID: number): boolean;
  function GetActiveLFGDungeonName(): string;
  function GetAllEntriesForCategory(category: number): number[];
  function GetDungeonInfo(lfgDungeonID: number): WoW.LFGDungeonInfo | undefined;
  function GetLFDLockStates(): WoW.LFGLockInfo[];
  function GetLevelUpInstances(currPlayerLevel: number, isRaid: boolean): number[];
  function GetRoleCheckDifficultyDetails(): LuaMultiReturn<[number | undefined, boolean]>;
  function HideNameFromUI(dungeonID: number): boolean;
  function IsGroupFinderEnabled(): boolean;
  function IsInLFGFollowerDungeon(): boolean;
  function IsInMatchmadeRaidWithoutRoleRequirements(): boolean;
  function IsLFDEnabled(): boolean;
  function IsLFGFollowerDungeon(dungeonID: number): boolean;
  function IsLFREnabled(): boolean;
}
declare namespace C_LFGList {
  function CanActiveEntryUseAutoAccept(): boolean;
  function CanCreateQuestGroup(questID: number): boolean;
  function CanCreateScenarioGroup(scenarioID: number): boolean;
  function ClearApplicationTextFields(): void;
  function ClearCreationTextFields(): void;
  function ClearSearchTextFields(): void;
  function ConfirmCensoredActiveEntry(): void;
  function CopyActiveEntryInfoToCreationFields(): void;
  function CreateListing(createData: WoW.LfgListingCreateData): boolean;
  function CreateScenarioListing(activityID: number, itemLevel: number, autoAccept: boolean, privateGroup: boolean, scenarioID: number): boolean;
  function DoesCensoredTextMatch(name: string, comment: string): boolean;
  function DoesEntryTitleMatchPrebuiltTitle(activityID: number, groupID: number, playstyle?: Enum.LFGEntryPlaystyle, generalPlaystyle?: Enum.LFGEntryGeneralPlaystyle): boolean;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetActiveEntryInfo(): MaybeSecret<WoW.LfgEntryData> | undefined;
  function GetActivityFullName(activityID: number, questID?: number, showWarmode?: boolean): string;
  function GetActivityGroupInfo(groupID: number): LuaMultiReturn<[string | undefined, number | undefined]>;
  function GetActivityInfoTable(activityID: number, questID?: number, showWarmode?: boolean): WoW.GroupFinderActivityInfo | undefined;
  function GetAdvancedFilter(): WoW.AdvancedFilterOptions;
  function GetApplicantBestDungeonScore(localID: number, applicantIndex: number): WoW.BestDungeonScoreMapInfo | undefined;
  function GetApplicantDungeonScoreForListing(localID: number, applicantIndex: number, activityID: number): WoW.BestDungeonScoreMapInfo | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetApplicantInfo(applicantID: number): MaybeSecret<WoW.LfgApplicantData> | undefined;
  function GetApplicantPvpRatingInfoForListing(localID: number, applicantIndex: number, activityID: number): WoW.PvpRatingInfo | undefined;
  function GetAvailableActivityGroups(categoryID: number, filter?: number): number[];
  function GetFilteredSearchResults(): LuaMultiReturn<[number, number[]]>;
  function GetGroupLeaverCountsByRole(): LuaMultiReturn<[number, number, number]>;
  function GetKeystoneForActivity(activityID: number): number | undefined;
  function GetLfgCategoryInfo(categoryID: number): WoW.LfgCategoryData | undefined;
  function GetOwnedKeystoneActivityAndGroupAndLevel(getTimewalking?: boolean): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetPlaystyleString(playstyle: Enum.LFGEntryPlaystyle, generalPlaystyle: Enum.LFGEntryGeneralPlaystyle, activityInfo: WoW.GroupFinderActivityInfo): string;
  function GetPremadeGroupFinderStyle(): Enum.PremadeGroupFinderStyle;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetSearchResultInfo(searchResultID: number): MaybeSecret<WoW.LfgSearchResultData> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetSearchResultLeaderInfo(searchResultID: number): MaybeSecret<WoW.LfgSearchResultPlayerInfo> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetSearchResultPlayerInfo(searchResultID: number, memberIndex: number): MaybeSecret<WoW.LfgSearchResultPlayerInfo> | undefined;
  function GetSearchResults(): LuaMultiReturn<[number, number[]]>;
  function HasActiveEntryInfo(): boolean;
  function HasSearchResultInfo(searchResultID: number): boolean;
  function IsCensoredActiveEntryUnresolved(): boolean;
  function IsPlayerAuthenticatedForLFG(activityCategoryID?: number): boolean;
  function IsPlayerValidForEndgameFieldEdits(): boolean;
  function IsPremadeGroupFinderEnabled(): boolean;
  function ListingUsesEndgameEditRestrictions(activityID: number): boolean;
  function ReportGroupAsAdvertisement(searchResultID: number): void;
  function RevealCensoredActiveEntry(): void;
  function RevealCensoredSearchResult(searchResultID: number): void;
  function SaveAdvancedFilter(options: WoW.AdvancedFilterOptions): void;
  function Search(categoryID: number, filter?: number, preferredFilters?: number, languageFilter?: WoW.WowLocale, searchCrossFactionListings?: boolean, advancedFilter?: WoW.AdvancedFilterOptions, activityIDsFilter?: number[]): void;
  function SetEntryTitle(activityID: number, groupID: number, playstyle?: Enum.LFGEntryPlaystyle, generalPlaystyle?: Enum.LFGEntryGeneralPlaystyle): void;
  function SetSearchToActivity(activityID: number): void;
  function SetSearchToQuestID(questID: number): void;
  function SetSearchToScenarioID(scenarioID: number): void;
  function UpdateListing(createData: WoW.LfgListingCreateData): boolean;
  function ValidateRequiredDungeonScore(dungeonScore: number): boolean;
  function ValidateRequiredPvpRatingForActivity(activityID: number, rating: number): boolean;
}
declare namespace C_LFGListRoles {
  function GetRoles(): WoW.LFGRoles | undefined;
  function GetSavedRoles(): WoW.LFGRoles | undefined;
  function SetRoles(roles: WoW.LFGRoles, limitToClassRoles?: boolean): boolean;
}
declare namespace C_LegendaryCrafting {
  function CloseRuneforgeInteraction(): void;
  function CraftRuneforgeLegendary(description: WoW.RuneforgeLegendaryCraftDescription): void;
  function GetRuneforgeItemPreviewInfo(baseItem: any, runeforgePowerID?: number, modifiers?: number[]): WoW.RuneforgeItemPreviewInfo | undefined;
  function GetRuneforgeLegendaryComponentInfo(runeforgeLegendary: any): WoW.RuneforgeLegendaryComponentInfo;
  function GetRuneforgeLegendaryCost(baseItem: any): WoW.CurrencyCost[];
  function GetRuneforgeLegendaryCraftSpellID(): number;
  function GetRuneforgeLegendaryCurrencies(): number[];
  function GetRuneforgeLegendaryUpgradeCost(runeforgeLegendary: any, upgradeItem: any): WoW.CurrencyCost[];
  function GetRuneforgeModifierInfo(baseItem: any, powerID: number | undefined, addedModifierIndex: number, modifiers: number[]): LuaMultiReturn<[string, string[]]>;
  function GetRuneforgeModifiers(): number[];
  function GetRuneforgePowerInfo(runeforgePowerID: number): WoW.RuneforgePower;
  function GetRuneforgePowerSlots(runeforgePowerID: number): string[];
  function GetRuneforgePowers(baseItem?: any, filter?: Enum.RuneforgePowerFilter): LuaMultiReturn<[number[], number[]]>;
  function GetRuneforgePowersByClassSpecAndCovenant(classID?: number, specID?: number, covenantID?: number, filter?: Enum.RuneforgePowerFilter): number[];
  function IsRuneforgeLegendary(item: any): boolean;
  function IsRuneforgeLegendaryMaxLevel(runeforgeLegendary: any): boolean;
  function IsUpgradeItemValidForRuneforgeLegendary(runeforgeLegendary: any, upgradeItem: any): boolean;
  function IsValidRuneforgeBaseItem(baseItem: any): boolean;
  function MakeRuneforgeCraftDescription(baseItem: any, runeforgePowerID: number, modifiers: number[]): WoW.RuneforgeLegendaryCraftDescription;
  function UpgradeRuneforgeLegendary(runeforgeLegendary: any, upgradeItem: any): void;
}
declare namespace C_LevelLink {
  function IsActionLocked(actionID: number): boolean;
  function IsSpellLocked(spellID: number): boolean;
}
declare namespace C_LevelSquish {
  function ConvertFollowerLevel(level: number, maxFollowerLevel: number): number;
  function ConvertPlayerLevel(level: number): number;
}
declare namespace C_LimitedInput {
  function LimitedInputAllowed(type: Enum.LimitedInputType): boolean;
}
declare namespace C_LiveEvent {
  function OnLiveEventBannerClicked(timerunningSeasonID: number): void;
  function OnLiveEventPopupClicked(timerunningSeasonID: number): void;
}
declare namespace C_LobbyMatchmakerInfo {
  function AbandonQueue(): void;
  function EnterQueue(playlistEntry: any): void;
  function GetCurrQueuePlaylistEntry(): any;
  function GetCurrQueueState(): Enum.PlunderstormQueueState;
  function GetQueueFromMainlineEnabled(): boolean;
  function GetQueueStartTime(): number;
  function IsInQueue(): boolean;
  function RespondToQueuePop(acceptQueue: boolean): void;
}
declare namespace C_Log {
  function LogErrorMessage(message: string): void;
  function LogMessage(message: string): void;
  function LogMessageWithPriority(priority: Enum.LogPriority, message: string): void;
  function LogWarningMessage(message: string): void;
}
declare namespace C_Loot {
  function GetLootRollDuration(rollID: number): number | undefined;
  function IsLegacyLootModeEnabled(): boolean;
}
declare namespace C_LootFrame {
  function TryAutoLoot(): void;
}
declare namespace C_LootHistory {
  function GetAllEncounterInfos(): WoW.EncounterLootInfo[];
  function GetInfoForEncounter(encounterID: number): WoW.EncounterLootInfo | undefined;
  function GetLootHistoryTime(): number;
  function GetSortedDropsForEncounter(encounterID: number): WoW.EncounterLootDropInfo[] | undefined;
  function GetSortedInfoForDrop(encounterID: number, lootListKey: number): WoW.EncounterLootDropInfo | undefined;
}
declare namespace C_LootJournal {
  function GetItemSetItems(setID: number): WoW.LootJournalItemInfo[] | undefined;
  function GetItemSets(classID?: number, specID?: number): WoW.LootJournalItemSetInfo[] | undefined;
}
declare namespace C_LoreText {
  function RequestLoreTextForCampaignID(campaignID: number): void;
}
declare namespace C_LossOfControl {
  /** Secret: SecretWhenLossOfControlRestricted. */
  function GetActiveLossOfControlData(index: number): MaybeSecret<WoW.LossOfControlData> | undefined;
  /** Secret: SecretWhenLossOfControlRestricted. */
  function GetActiveLossOfControlDataByUnit(unitToken: string, index: number): MaybeSecret<WoW.LossOfControlData> | undefined;
  function GetActiveLossOfControlDataCount(): number;
  function GetActiveLossOfControlDataCountByUnit(unitToken: string): number;
  function GetActiveLossOfControlDuration(unitToken: string, index: number): LuaDurationObject | undefined;
}
declare namespace C_MacOptions {
  function AreOSShortcutsDisabled(): LuaMultiReturn<[boolean | undefined, boolean]>;
  function GetGameBundleName(): string;
  function HasNewStyleInputMonitoring(): boolean;
  function IsInputMonitoringEnabled(): boolean;
  function IsMicrophoneEnabled(): boolean;
  function IsUniversalAccessEnabled(): boolean;
  function OpenInputMonitoring(): void;
  function OpenMicrophoneRequestDialogue(): void;
  function OpenUniversalAccess(): void;
  function SetOSShortcutsDisabled(disable: boolean): void;
}
declare namespace C_Macro {
  function GetMacroName(macroId: number): string | undefined;
  function GetSelectedMacroIcon(macroId: number): number;
  function RunMacroText(text: string, button: string): void;
  function SetMacroExecuteLineCallback(cb: WoW.MacroExecuteLineCallback): void;
}
declare namespace C_Mail {
  function CanCheckInbox(): LuaMultiReturn<[boolean, number]>;
  function GetCraftingOrderMailInfo(inboxIndex: number): WoW.CraftingOrderMailInfo | undefined;
  function HasInboxMoney(inboxIndex: number): boolean;
  function IsCODEnabled(): boolean;
  function IsCommandPending(): boolean;
  function SetOpeningAll(openingAll: boolean): void;
}
declare namespace C_MajorFactions {
  function GetCurrentRenownLevel(majorFactionID: number): number;
  function GetMajorFactionData(majorFactionID: number): WoW.MajorFactionData | undefined;
  function GetMajorFactionIDs(expansionID?: number): number[];
  function GetMajorFactionProgressionInfo(majorFactionID: number): WoW.MajorFactionProgressionInfo | undefined;
  function GetMajorFactionRenownInfo(majorFactionID: number): WoW.MajorFactionRenownInfo | undefined;
  function GetRenownLevels(majorFactionID: number): WoW.MajorFactionRenownLevelInfo[];
  function GetRenownNPCFactionID(): number;
  function GetRenownRewardsForLevel(majorFactionID: number, renownLevel: number): WoW.MajorFactionRenownRewardInfo[];
  function GetTotalReputationForRenownLevel(majorFactionID: number, renownLevel: number): number;
  function HasMaximumRenown(majorFactionID: number): boolean;
  function IsMajorFactionHiddenFromExpansionPage(majorFactionID: number): boolean;
  function IsWeeklyRenownCapped(majorFactionID: number): boolean;
  function ShouldDisplayMajorFactionAsJourney(majorFactionID: number): boolean;
  function ShouldUseJourneyRewardTrack(majorFactionID: number): boolean;
}
declare namespace C_Map {
  function CanSetUserWaypointOnMap(uiMapID: number): boolean;
  function ClearUserWaypoint(): void;
  function CloseWorldMapInteraction(): void;
  function GetAreaInfo(areaID: number): string;
  /** Only works for the player and party members. */
  function GetBestMapForUnit(unitToken: string): number | undefined;
  function GetBountySetMaps(bountySetID: number): number[];
  function GetFallbackWorldMapID(): number;
  function GetMapArtBackgroundAtlas(uiMapID: number): string;
  function GetMapArtHelpTextPosition(uiMapID: number): Enum.MapCanvasPosition;
  function GetMapArtID(uiMapID: number): number | undefined;
  function GetMapArtLayerTextures(uiMapID: number, layerIndex: number): number[] | undefined;
  function GetMapArtLayers(uiMapID: number): WoW.UiMapLayerInfo[] | undefined;
  function GetMapArtZoneTextPosition(uiMapID: number): Enum.MapCanvasPosition;
  function GetMapBannersForMap(uiMapID: number): WoW.MapBannerInfo[];
  function GetMapChildrenInfo(uiMapID: number, mapType?: Enum.UIMapType, allDescendants?: boolean): WoW.UiMapDetails[] | undefined;
  function GetMapDisplayInfo(uiMapID: number): boolean | undefined;
  function GetMapGroupID(uiMapID: number): number | undefined;
  function GetMapGroupMembersInfo(uiMapGroupID: number): WoW.UiMapGroupMemberInfo[] | undefined;
  function GetMapHighlightInfoAtPosition(uiMapID: number, x: number, y: number): LuaMultiReturn<[number | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetMapHighlightPulseInfo(uiMapID: number): LuaMultiReturn<[number | undefined, string | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetMapInfo(uiMapID: number): WoW.UiMapDetails | undefined;
  function GetMapInfoAtPosition(uiMapID: number, x: number, y: number, ignoreZoneMapPositionData?: boolean): WoW.UiMapDetails | undefined;
  function GetMapLevels(uiMapID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined]>;
  function GetMapLinksForMap(uiMapID: number): WoW.MapLinkInfo[];
  function GetMapPosFromWorldPos(continentID: number, worldPosition: any, overrideUiMapID?: number): LuaMultiReturn<[number | undefined, any | undefined]>;
  function GetMapRectOnMap(uiMapID: number, topUiMapID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined]>;
  /** Returns the size in yards of the area represented by the map. */
  function GetMapWorldSize(uiMapID: number): LuaMultiReturn<[number, number]>;
  /** Only works for the player and party members. */
  function GetPlayerMapPosition(uiMapID: number, unitToken: string): any | undefined;
  function GetUserWaypoint(): any | undefined;
  function GetUserWaypointFromHyperlink(hyperlink: string): any | undefined;
  function GetUserWaypointHyperlink(): string | undefined;
  function GetUserWaypointPositionForMap(uiMapID: number): any | undefined;
  function GetWorldPosFromMapPos(uiMapID: number, mapPosition: any): LuaMultiReturn<[number | undefined, any | undefined]>;
  function HasUserWaypoint(): boolean;
  function IsCityMap(uiMapID: number): boolean;
  function IsMapValidForNavBarDropdown(uiMapID: number): boolean;
  function MapHasArt(uiMapID: number): boolean;
  function OpenWorldMap(uiMapID?: number): void;
  function RequestPreloadMap(uiMapID: number): void;
  function SetUserWaypoint(point: any): boolean;
}
declare namespace C_MapExplorationInfo {
  function GetExploredAreaIDsAtPosition(uiMapID: number, normalizedPosition: any): number[] | undefined;
  function GetExploredMapTextures(uiMapID: number): WoW.UiMapExplorationInfo[] | undefined;
}
declare namespace C_MerchantFrame {
  function GetBuybackItemID(buybackSlotIndex: number): number | undefined;
  function GetItemInfo(index: number): WoW.MerchantItemInfo | undefined;
  function GetMerchantCurrencies(): number[] | undefined;
  function GetNumJunkItems(): number;
  function IsMerchantItemRefundable(index: number): boolean;
  function IsSellAllJunkEnabled(): boolean;
  function SellAllJunkItems(): void;
}
declare namespace C_Minimap {
  function CanTrackBattlePets(): boolean;
  function ClearAllTracking(): void;
  function ClearMinimapInsetInfo(): void;
  function GetDefaultTrackingValue(filterType: Enum.MinimapTrackingFilter): boolean;
  function GetDrawGroundTextures(): boolean;
  function GetNumQuestPOIWorldEffects(): number;
  function GetNumTrackingTypes(): number;
  function GetPOITextureCoords(index?: number): LuaMultiReturn<[number, number, number, number]>;
  function GetTrackingFilter(spellIndex: number): WoW.MinimapScriptTrackingFilter;
  function GetTrackingInfo(spellIndex: number): WoW.MinimapScriptTrackingInfo | undefined;
  function GetUiMapID(): number | undefined;
  function GetViewRadius(): number;
  function IsFilteredOut(filterType: Enum.MinimapTrackingFilter): boolean;
  function IsInsideQuestBlob(questID: number): boolean;
  function IsRotateMinimapIgnored(): boolean;
  function IsTrackingAccountCompletedQuests(): boolean;
  function IsTrackingBattlePets(): boolean;
  function IsTrackingHiddenQuests(): boolean;
  function SetDrawGroundTextures(draw: boolean): void;
  function SetIgnoreRotateMinimap(ignore: boolean): void;
  function SetMinimapInsetInfo(minAngle: number, maxAngle: number, scalar: number): void;
  function SetTracking(index: number, on: boolean): void;
  function ShouldUseHybridMinimap(): boolean;
}
declare namespace C_ModelInfo {
  /** This function does nothing in public clients */
  function AddActiveModelScene(modelSceneFrame: ModelSceneFrame, modelSceneID: number): void;
  /** This function does nothing in public clients */
  function AddActiveModelSceneActor(modelSceneFrameActor: ModelSceneFrameActor, modelSceneActorID: number): void;
  /** This function does nothing in public clients */
  function ClearActiveModelScene(modelSceneFrame: ModelSceneFrame): void;
  /** This function does nothing in public clients */
  function ClearActiveModelSceneActor(modelSceneFrameActor: ModelSceneFrameActor): void;
  function GetModelSceneActorDisplayInfoByID(modelActorDisplayID: number): WoW.UIModelSceneActorDisplayInfo | undefined;
  function GetModelSceneActorInfoByID(modelActorID: number): WoW.UIModelSceneActorInfo | undefined;
  function GetModelSceneCameraInfoByID(modelSceneCameraID: number): WoW.UIModelSceneCameraInfo | undefined;
  function GetModelSceneInfoByID(modelSceneID: number): LuaMultiReturn<[Enum.ModelSceneType | undefined, number[] | undefined, number[] | undefined, number | undefined]>;
}
declare namespace C_ModifiedInstance {
  function GetModifiedInstanceInfoFromMapID(mapID: number): WoW.ModifiedInstanceInfo | undefined;
}
declare namespace C_MountJournal {
  function ApplyMountEquipment(itemLocation: any): boolean;
  function AreMountEquipmentEffectsSuppressed(): boolean;
  function ClearFanfare(mountID: number): void;
  function ClearRecentFanfares(): void;
  function Dismiss(): void;
  function GetAllCreatureDisplayIDsForMountID(mountID: number): number[];
  function GetAppliedMountEquipmentID(): number | undefined;
  function GetCollectedDragonridingMounts(): number[];
  function GetCollectedFilterSetting(filterIndex: number): boolean;
  function GetDisplayedMountAllCreatureDisplayInfo(mountIndex: number): WoW.MountCreatureDisplayInfo[] | undefined;
  function GetDisplayedMountID(displayIndex: number): number;
  function GetDisplayedMountInfo(displayIndex: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, boolean | undefined, boolean | undefined, number | undefined, boolean | undefined, boolean | undefined, Enum.PvPFaction | undefined, boolean | undefined, boolean | undefined, number | undefined, boolean | undefined]>;
  function GetDisplayedMountInfoExtra(mountIndex: number): LuaMultiReturn<[number | undefined, string | undefined, string | undefined, boolean | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetDynamicFlightModeSpellID(): number;
  function GetIsFavorite(mountIndex: number): LuaMultiReturn<[boolean, boolean]>;
  function GetMountAllCreatureDisplayInfoByID(mountID: number): WoW.MountCreatureDisplayInfo[] | undefined;
  function GetMountEquipmentUnlockLevel(): number;
  function GetMountFromItem(itemID: number): number | undefined;
  function GetMountFromSpell(spellID: MaybeSecret<string | number>): number | undefined;
  function GetMountIDs(): number[];
  function GetMountInfoByID(mountID: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, boolean | undefined, boolean | undefined, number | undefined, boolean | undefined, boolean | undefined, Enum.PvPFaction | undefined, boolean | undefined, boolean | undefined, number | undefined, boolean | undefined]>;
  function GetMountInfoExtraByID(mountID: number): LuaMultiReturn<[number | undefined, string | undefined, string | undefined, boolean | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetMountLink(spellID: number): string | undefined;
  function GetMountUsabilityByID(mountID: number, checkIndoors: boolean): LuaMultiReturn<[boolean | undefined, string | undefined]>;
  function GetNumDisplayedMounts(): number;
  function GetNumMounts(): number;
  function GetNumMountsNeedingFanfare(): number;
  function HasDisplayableMount(): boolean;
  /** Returns whether the player has unlocked the ability to switch between Skyriding and steady flight styles for flying mounts . */
  function IsDragonridingUnlocked(): boolean;
  /** Determines if the item is mount equipment based on its class and subclass. */
  function IsItemMountEquipment(itemLocation: any): boolean;
  function IsMountEquipmentApplied(): boolean;
  function IsSourceChecked(filterIndex: number): boolean;
  function IsTypeChecked(filterIndex: number): boolean;
  function IsUsingDefaultFilters(): boolean;
  function IsValidSourceFilter(filterIndex: number): boolean;
  function IsValidTypeFilter(filterIndex: number): boolean;
  function MountEquipmentAvailable(): boolean;
  function NeedsFanfare(mountID: number): boolean;
  function Pickup(displayIndex: number): void;
  function PickupDynamicFlightMode(): void;
  function SetAllSourceFilters(isChecked: boolean): void;
  function SetAllTypeFilters(isChecked: boolean): void;
  function SetCollectedFilterSetting(filterIndex: number, isChecked: boolean): void;
  function SetDefaultFilters(): void;
  function SetIsFavorite(mountIndex: number, isFavorite: boolean): void;
  function SetSearch(searchValue: string): void;
  function SetSourceFilter(filterIndex: number, isChecked: boolean): void;
  function SetTypeFilter(filterIndex: number, isChecked: boolean): void;
  function SummonByID(mountID: number): void;
  function SwapDynamicFlightMode(): void;
}
declare namespace C_MythicPlus {
  function GetCurrentAffixes(): WoW.MythicPlusKeystoneAffix[] | undefined;
  function GetCurrentSeason(): number;
  function GetCurrentSeasonValues(): LuaMultiReturn<[number, number, number]>;
  function GetCurrentUIDisplaySeason(): number | undefined;
  function GetEndOfRunGearSequenceLevel(keystoneLevel: number): number | undefined;
  function GetLastWeeklyBestInformation(): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetOwnedKeystoneChallengeMapID(): number | undefined;
  function GetOwnedKeystoneLevel(): number | undefined;
  function GetOwnedKeystoneMapID(): number | undefined;
  function GetRewardLevelForDifficultyLevel(difficultyLevel: number): LuaMultiReturn<[number, number]>;
  function GetRewardLevelFromKeystoneLevel(keystoneLevel: number): number | undefined;
  function GetRunHistory(includePreviousWeeks?: boolean, includeIncompleteRuns?: boolean, currentSeasonOnly?: boolean): WoW.MythicPlusRunInfo[];
  /** Gets the active players best runs by the seasonal tracked affixes as well as their overall score for the current season. */
  function GetSeasonBestAffixScoreInfoForMap(mapChallengeModeID: number): LuaMultiReturn<[WoW.MythicPlusAffixScoreInfo[] | undefined, number | undefined]>;
  function GetSeasonBestForMap(mapChallengeModeID: number): LuaMultiReturn<[WoW.MapSeasonBestInfo | undefined, WoW.MapSeasonBestInfo | undefined]>;
  function GetSeasonBestMythicRatingFromThisExpansion(): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetWeeklyBestForMap(mapChallengeModeID: number): LuaMultiReturn<[number | undefined, number | undefined, WoW.CalendarTime | undefined, number[] | undefined, WoW.MythicPlusMember[] | undefined, number | undefined]>;
  function GetWeeklyChestRewardLevel(): LuaMultiReturn<[number, number, number, number]>;
  function IsMythicPlusActive(): boolean;
  function RequestCurrentAffixes(): void;
  function RequestMapInfo(): void;
  function RequestRewards(): void;
}
declare namespace C_NamePlate {
  function GetNamePlateForUnit(unitToken: any, includeForbidden?: boolean): any;
  function GetNamePlateSize(): LuaMultiReturn<[number, number]>;
  function GetNamePlates(): any[];
  function SetNamePlateSize(width: number, height: number): void;
}
declare namespace C_NamePlateManager {
  /** Returns the values used to adjust the hit testing area for nameplates. */
  function GetNamePlateHitTestInsets(type: Enum.NamePlateType): LuaMultiReturn<[number, number, number, number]>;
  /** Returns whether the unit to which the nameplate is attached is behind the player's camera. */
  function IsNamePlateUnitBehindCamera(unitToken: any): boolean;
  /** Provide values to adjust the hit testing area for nameplates. Positive values will decrease the hit test area, negative values will increase it. Note that all hit testing is clamped to the bounds of the nameplate and can not be moved outside it. */
  function SetNamePlateHitTestInsets(type: Enum.NamePlateType, left: number, right: number, top: number, bottom: number): void;
  /** Set whether the nameplate attached to a unit is considered simplified, which can change the way it's displayed. */
  function SetNamePlateSimplified(unitToken: any, isSimplified: boolean): void;
}
declare namespace C_NameUtil {
  /** Replaces the character surname separator with a link separator in a full name string. */
  function ReplaceSurnameSeparatorWithLinkSeparator(fullName: string): string;
}
declare namespace C_Navigation {
  function GetDistance(): number;
  function GetFrame(): ScriptRegion | undefined;
  function GetNearestPartyMemberToken(): string;
  function GetNextWaypointForMap(uiMapID: number): LuaMultiReturn<[number | undefined, number | undefined, string | undefined]>;
  function GetTargetState(): Enum.NavigationState;
  function HasValidScreenPosition(): boolean;
  function WasClampedToScreen(): boolean;
}
declare namespace C_NeighborhoodInitiative {
  function AddTrackedInitiativeTask(initiativeTaskID: number): void;
  function GetActiveNeighborhood(): string;
  function GetAvailableHouseXP(): number;
  function GetInitiativeActivityLogInfo(): WoW.InitiativeActivityLogInfo | undefined;
  function GetInitiativeTaskChatLink(initiativeTaskID: number): string;
  function GetInitiativeTaskInfo(initiativeTaskID: number): WoW.InitiativeTaskInfo | undefined;
  function GetInitiativeTaskRewardScaling(taskID: number, numItems: number): number;
  function GetNeighborhoodInitiativeInfo(): WoW.NeighborhoodInitiativeInfo | undefined;
  function GetRequiredLevel(): number;
  function GetTrackedInitiativeTasks(): WoW.InitiativeTasksTracked;
  function IsInitiativeEnabled(): boolean;
  function IsPlayerInNeighborhoodGroup(): boolean;
  function IsViewingActiveNeighborhood(): boolean;
  function PlayerHasInitiativeAccess(): boolean;
  function PlayerMeetsRequiredLevel(): boolean;
  function RemoveTrackedInitiativeTask(initiativeTaskID: number): void;
  function RequestInitiativeActivityLog(): void;
  function RequestNeighborhoodInitiativeInfo(): void;
  function SetActiveNeighborhood(neighborhoodGUID: string): void;
  function SetViewingNeighborhood(neighborhoodGUID: string): void;
}
declare namespace C_NewItems {
  function ClearAll(): void;
  function IsNewItem(containerIndex: Enum.BagIndex, slotIndex: number): boolean;
  function RemoveNewItem(containerIndex: Enum.BagIndex, slotIndex: number): void;
}
declare namespace C_PaperDollInfo {
  function AmmoNeeded(): boolean;
  function CanAutoEquipCursorItem(): boolean;
  /** Cancels active temporary enchantments on inventory slot items. Imbue enchants take priority over temporary enchants. */
  function CancelTemporaryEnchantment(slot: any): void;
  function CursorCanGoInSlot(slotIndex: number): boolean;
  function GetArmorEffectiveness(armor: number, attackerLevel: number): number;
  function GetArmorEffectivenessAgainstTarget(armor: number): number | undefined;
  function GetInspectAzeriteItemEmpoweredChoices(unit: string, equipmentSlotIndex: number): number[] | undefined;
  function GetInspectGuildInfo(unitString: string): LuaMultiReturn<[number, number, string, string]>;
  function GetInspectItemLevel(unit: string): number;
  function GetInspectRatedBGBlitzData(): WoW.InspectPVPData;
  function GetInspectRatedBGData(): WoW.InspectRatedBGData;
  function GetInspectRatedSoloShuffleData(): WoW.InspectPVPData;
  function GetInventorySlotInfo(slotName: string): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined]>;
  function GetInventorySlotInfoForInvSlot(invSlotValue: number): LuaMultiReturn<[number | undefined, number | undefined, boolean | undefined, string | undefined]>;
  function GetMinItemLevel(): number | undefined;
  function GetStaggerPercentage(unit: string): LuaMultiReturn<[number, number | undefined]>;
  /** Queries information about active temporary enchants on inventory slot items. Imbue enchants take priority over temporary enchants. */
  function GetTemporaryEnchantmentInfo(slot: any): WoW.TemporaryItemEnchantInfo | undefined;
  function IsInventorySlotEnabled(slotName: string): boolean;
  function IsRangedSlotShown(): boolean;
  function OffhandHasShield(): boolean;
  function OffhandHasWeapon(): boolean;
}
declare namespace C_PartyInfo {
  function IsRaidListEnabled(): boolean;
  function IsRaidListSupported(): boolean;
  function AllowedToDoPartyConversion(toRaid: boolean): boolean;
  function CanFormCrossFactionParties(): boolean;
  function CanInvite(): boolean;
  /** Returns whether it's possible to start a vote at this time */
  function CanStartInstanceAbandonVote(): boolean;
  function ChallengeModeRestrictionsActive(): boolean;
  /** Immediately convert to raid with no regard for potentially destructive actions. */
  function ConfirmConvertToRaid(): void;
  function ConfirmInviteTravelPass(targetName: string, targetGUID: string): void;
  /** Immediately invites the named unit to a party, with no regard for potentially destructive actions. */
  function ConfirmInviteUnit(targetName: string): void;
  /** Immediately leave the party with no regard for potentially destructive actions */
  function ConfirmLeaveParty(category?: number): void;
  function ConfirmReadyCheck(isReady: boolean): void;
  /** Immediately request an invite into the target party, this is the confirmation function to call after RequestInviteFromUnit, or if you would like to skip the confirmation process. */
  function ConfirmRequestInviteFromUnit(targetName: string, tank?: boolean, healer?: boolean, dps?: boolean): void;
  function ConvertToParty(): void;
  /** Usually this will convert to raid immediately. In some cases (e.g. PartySync) the user will be prompted to confirm converting to raid, because it's potentially destructive. */
  function ConvertToRaid(): void;
  function DelveTeleportOut(): void;
  function DemoteAssistant(name: string, exactNameMatch?: boolean): void;
  function DoCountdown(seconds: number): boolean;
  function DoReadyCheck(): void;
  function GetActiveCategories(): number[] | undefined;
  function GetAvailableLootMethods(): Enum.LootMethod[];
  /** Returns the total duration of the shutdown time after a vote passes and how much time is left before it ends */
  function GetInstanceAbandonShutdownTime(): LuaMultiReturn<[number, number]>;
  /** Returns the total duration of the abandon vote cooldown and how much time is left before it ends */
  function GetInstanceAbandonVoteCooldownTime(): LuaMultiReturn<[number | undefined, number | undefined]>;
  /** Returns values controlling the vote */
  function GetInstanceAbandonVoteRequirements(): LuaMultiReturn<[number, number]>;
  /** Returns how the player voted, nil for not yet */
  function GetInstanceAbandonVoteResponse(): boolean | undefined;
  /** Returns the total duration of the vote and how much time is left before it ends */
  function GetInstanceAbandonVoteTime(): LuaMultiReturn<[number, number]>;
  function GetInviteConfirmationInvalidQueues(inviteGUID: string): WoW.QueueSpecificInfo[] | undefined;
  function GetInviteReferralInfo(inviteGUID: string): LuaMultiReturn<[string | undefined, string | undefined, Enum.PartyRequestJoinRelation | undefined, boolean | undefined, string | undefined]>;
  function GetLootMethod(): LuaMultiReturn<[Enum.LootMethod, number | undefined, number | undefined]>;
  function GetLootMethodStyle(): Enum.LootMethodStyles;
  function GetMinItemLevel(avgItemLevelCategory: Enum.AvgItemLevelCategories): LuaMultiReturn<[number, string]>;
  function GetMinLevel(category?: number): number;
  /** Returns how many players have voted either way */
  function GetNumInstanceAbandonGroupVoteResponses(): number;
  function GetRestrictPings(): Enum.RestrictPingsTo;
  /** Attempt to invite the named unit to a party, requires confirmation in some cases (e.g. the party will convert to a raid, or if there is a party sync in progress). */
  function InviteUnit(targetName: string): void;
  function IsChallengeModeActive(): boolean;
  function IsChallengeModeKeystoneOwner(): boolean;
  function IsCrossFactionParty(category?: number): boolean;
  function IsDelveComplete(): boolean;
  function IsDelveInProgress(): boolean;
  function IsGUIDInGroup(guid: string, category?: number): boolean;
  function IsLootMethodAvailable(method: Enum.LootMethod): boolean;
  function IsPartyFull(category?: number): boolean;
  function IsPartyInJailersTower(): boolean;
  function IsPartyWalkIn(): boolean;
  /** Usually this will leave the party immediately. In some cases (e.g. PartySync) the user will be prompted to confirm leaving the party, because it's potentially destructive */
  function LeaveParty(category?: number): void;
  function PromoteToAssistant(name: string, exactNameMatch?: boolean): void;
  function PromoteToLeader(name: string, exactNameMatch?: boolean): void;
  /** Attempt to request an invite into the target party, requires confirmation in some cases (e.g. there is a party sync in progress). */
  function RequestInviteFromUnit(targetName: string, tank?: boolean, healer?: boolean, dps?: boolean): void;
  function SetEveryoneIsAssistant(isAssistant: boolean): boolean;
  /** Vote on whether to abandon instance, true for yes, false for no */
  function SetInstanceAbandonVoteResponse(response: boolean): void;
  function SetLootMethod(method: Enum.LootMethod, lootMaster?: string): boolean;
  function SetRestrictPings(restrictTo: Enum.RestrictPingsTo): void;
  /** Start the vote */
  function StartInstanceAbandonVote(): void;
  function UninviteUnit(name: string, reason?: string, exactNameMatch?: boolean): void;
}
declare namespace C_PartyPose {
  function ExtraAction(partyPoseID: number): void;
  function GetPartyPoseInfoByID(mapID: number): WoW.PartyPoseInfo | undefined;
  function GetPartyPoseInfoByMapID(mapID: number): WoW.PartyPoseInfo | undefined;
  function HasExtraAction(partyPoseID: number): boolean;
}
declare namespace C_PerksActivities {
  function AddTrackedPerksActivity(perksActivityID: number): void;
  function ClearPerksActivitiesPendingCompletion(): void;
  function GetAllPerksActivityTags(): WoW.PerksActivityTags;
  function GetPerksActivitiesInfo(): WoW.PerksActivitiesInfo;
  function GetPerksActivitiesPendingCompletion(): WoW.PerksActivitiesPending;
  function GetPerksActivityChatLink(perksActivityID: number): string;
  function GetPerksActivityInfo(perksActivityID: number): WoW.PerksActivityInfo | undefined;
  function GetPerksUIThemePrefix(): string;
  function GetTrackedPerksActivities(): WoW.PerksActivitiesTracked;
  function RemoveTrackedPerksActivity(perksActivityID: number): void;
}
declare namespace C_PerksProgram {
  function ClearFrozenPerksVendorItem(): void;
  function CloseInteraction(): void;
  function GetAvailableCategoryIDs(): number[];
  function GetAvailableVendorItemIDs(): number[];
  function GetCategoryInfo(categoryID: number): WoW.PerksVendorCategoryInfo;
  function GetCurrencyAmount(): number;
  function GetDraggedPerksVendorItem(): number;
  function GetFrozenPerksVendorItemInfo(): WoW.PerksVendorItemInfo | undefined;
  function GetPendingChestRewards(): WoW.PerksProgramPendingChestRewards[];
  function GetPerksProgramItemDisplayInfo(id: number): WoW.PerksProgramItemDisplayInfo;
  function GetTimeRemaining(vendorItemID: number): number;
  function GetVendorItemInfo(vendorItemID: number): WoW.PerksVendorItemInfo;
  function GetVendorItemInfoRefundTimeLeft(vendorItemID: number): number;
  function IsAttackAnimToggleEnabled(): boolean;
  function IsFrozenPerksVendorItem(perksVendorItemID: number): boolean;
  function IsMountSpecialAnimToggleEnabled(): boolean;
  function ItemSelectedTelemetry(perksVendorItemID: number): void;
  function PickupPerksVendorItem(perksVendorItemID: number): void;
  function RequestCartCheckout(perksVendorItemIDs: number[]): void;
  function RequestPendingChestRewards(): void;
  function RequestPurchase(perksVendorItemID: number): void;
  function RequestRefund(perksVendorItemID: number): void;
  function ResetHeldItemDragAndDrop(): void;
  function SetFrozenPerksVendorItem(): void;
}
declare namespace C_PetBattles {
  function GetBreedQuality(petOwner: Enum.BattlePetOwner, slot: number): Enum.BattlePetBreedQuality;
  function GetIcon(petOwner: Enum.BattlePetOwner, slot: number): number | undefined;
  function GetName(petOwner: Enum.BattlePetOwner, slot: number): LuaMultiReturn<[string | undefined, string | undefined]>;
  function IsPlayerNPC(): boolean;
  function IsWildBattle(): boolean;
}
declare namespace C_PetInfo {
  function CanPetEatItem(itemID: number): boolean;
  function GetPetFoodTypes(): string[];
  function GetPetHappiness(): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetPetLoyalty(): string | undefined;
  function GetPetTalentTree(): string | undefined;
  function GetPetTamersForMap(uiMapID: number): WoW.PetTamerMapInfo[];
  function GetPetTrainingPoints(): LuaMultiReturn<[number, number]>;
  function GetPetUIModelSceneID(): number;
  function GetSpellForPetAction(actionID: number): number | undefined;
  function IsPetActionPassive(actionID: number): boolean;
  function IsPetOrderMoveToPending(): boolean;
  function PetAbandon(petNumber?: number): void;
  function PetAssistMode(): void;
  function PetRename(name: string, petNumber?: number, declensions?: string[]): void;
}
declare namespace C_PetJournal {
  function ClearHoveredBattlePet(): void;
  function ClearSearchFilter(): void;
  function DismissSummonedPet(petID: string): void;
  function GetDisplayIDByIndex(speciesID: number, index: number): number | undefined;
  function GetDisplayProbabilityByIndex(speciesID: number, index: number): number | undefined;
  function GetNonBattlePetLinkByIndex(index: number): string;
  function GetNumDisplays(speciesID: number): number | undefined;
  function GetNumPetsInJournal(creatureID: number): LuaMultiReturn<[number, number]>;
  function GetOwnedPetIDs(): string[];
  function GetPetAbilityInfo(abilityID: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined]>;
  function GetPetAbilityListTable(speciesID: number): WoW.PetAbilityLevelInfo[] | undefined;
  function GetPetInfoTableByPetID(petID: string): WoW.PetJournalPetInfo | undefined;
  function GetPetInfoTableBySpeciesID(speciesID: number): WoW.PetJournalPetInfo | undefined;
  function GetPetLoadOutInfo(slot: number): LuaMultiReturn<[string | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetPetSummonInfo(battlePetGUID: string): LuaMultiReturn<[boolean, Enum.PetJournalError, string]>;
  function GetSearchFilter(): string;
  function HasFavoritePets(): boolean;
  function IsCurrentlySummoned(petID: string): boolean;
  function IsUsingDefaultFilters(): boolean;
  function PetIsSummonable(battlePetGUID: string): boolean;
  function PetUsesRandomDisplay(speciesID: number): boolean | undefined;
  function SetDefaultFilters(): void;
  function SetHoveredBattlePet(battlePetGUID: string): void;
  function SetSearchFilter(filterText: string): void;
  function SpellTargetBattlePet(battlePetGUID: string): void;
}
declare namespace C_PhotoSharing {
  function BeginAuthorizationFlow(): void;
  function ClearAuthorization(): void;
  function CompleteAuthorizationFlow(callbackURL: string): void;
  function GetCropRatio(): number;
  function GetPhotoSharingAuthURL(): string;
  function GetStatus(): Enum.PhotoSharingStatus;
  function IsAuthorized(): boolean;
  function IsEnabled(): boolean;
  function SetScreenshotPreviewTexture(textureObject: Texture): void;
  function TakePhoto(): void;
  function UploadPhotoToService(optionalTitle?: string, optionalDescription?: string): void;
}
declare namespace C_Ping {
  function GetCooldownInfo(): WoW.PingCooldownInfo;
  function GetDefaultPingOptions(): WoW.PingTypeInfo[];
  function GetTextureKitForType(type: Enum.PingSubjectType): string;
  function IsPingSystemEnabled(): boolean;
  function SendMacroPing(macroInfo: WoW.PingMacroInfo): void;
  function TogglePingListener(down: boolean): void;
}
declare namespace C_PingSecure {
  function ClearHitTestPingInfo(): void;
  function CreateFrame(): void;
  function DisplayError(error: string): void;
  function GetTargetPingReceiver(mousePosX: number, mousePosY: number): ScriptRegion;
  function SendHitTestPing(type?: Enum.PingSubjectType): WoW.SendPingResult;
  function SendPlayerItemPing(itemID: number): WoW.SendPingResult;
  function SendPlayerSpellCategoryPing(spellCategoryID: number): WoW.SendPingResult;
  function SendPlayerSpellPing(spellID: number): WoW.SendPingResult;
  function SendUnitPing(target: string, type?: Enum.PingSubjectType, isPlayerResource?: boolean): WoW.SendPingResult;
  function SetHitTestPingTarget(mousePosX: number, mousePosY: number, forcePointPing?: boolean): Enum.PingSetTargetState;
  function SetHitTestTargetAndSendPing(): WoW.SendPingResult;
  function SetPendingPingOffScreenCallback(cb: WoW.PendingPingOffScreenCallback): void;
  function SetPingCooldownStartedCallback(cb: WoW.PingCooldownStartedCallback): void;
  function SetPingPinFrameAddedCallback(cb: WoW.PingPinFrameAddedCallback): void;
  function SetPingPinFrameRemovedCallback(cb: WoW.PingPinFrameRemovedCallback): void;
  function SetPingPinFrameScreenClampStateUpdatedCallback(cb: WoW.PingPinFrameScreenClampStateUpdatedCallback): void;
  function SetPingRadialWheelCreatedCallback(cb: WoW.PingRadialWheelCreatedCallback): void;
  function SetSendMacroPingCallback(cb: WoW.SendMacroPingCallback): void;
  function SetTogglePingListenerCallback(cb: WoW.TogglePingListenerCallback): void;
}
declare namespace C_PlayerChoice {
  function GetCurrentPlayerChoiceInfo(): WoW.PlayerChoiceInfo | undefined;
  function GetNumRerolls(): number;
  function GetRemainingTime(): number | undefined;
  function IsWaitingForPlayerChoiceResponse(): boolean;
  function OnUIClosed(): void;
  function RequestRerollPlayerChoice(): void;
  function SendPlayerChoiceResponse(responseID: number): void;
}
declare namespace C_PlayerInfo {
  function GUIDIsPlayer(guid: string): boolean;
  function GetClass(playerLocation: any): LuaMultiReturn<[string | undefined, string | undefined, number | undefined]>;
  function GetName(playerLocation: any): string | undefined;
  function GetRace(playerLocation: any): number | undefined;
  function GetSex(playerLocation: any): Enum.UnitSex | undefined;
  function IsConnected(playerLocation?: any): boolean | undefined;
  function UnitIsSameServer(playerLocation: any): boolean;
  function CanPlayerEnterChromieTime(): boolean;
  function CanPlayerUseAreaLoot(): boolean;
  function CanPlayerUseMountEquipment(): LuaMultiReturn<[boolean, string]>;
  function CanUseItem(itemID: number): boolean;
  function GetAlternateFormInfo(): LuaMultiReturn<[boolean, boolean]>;
  function GetContentDifficultyCreatureForPlayer(unitToken: string): Enum.RelativeContentDifficulty;
  function GetContentDifficultyQuestForPlayer(questID: number): Enum.RelativeContentDifficulty;
  function GetDisplayID(): number;
  function GetGlidingInfo(): LuaMultiReturn<[boolean, boolean, number]>;
  function GetInstancesUnlockedAtLevel(level: number, isRaid: boolean): number[] | undefined;
  function GetNativeDisplayID(): number;
  function GetPetStableCreatureDisplayInfoID(index: number): number;
  function GetPlayerCharacterData(): WoW.PlayerInfoCharacterData | undefined;
  /** Returns the players mythic+ rating summary which includes the runs they've completed as well as their current season m+ rating */
  function GetPlayerMythicPlusRatingSummary(playerToken: string): WoW.MythicPlusRatingSummary | undefined;
  function HasAccountInventoryLock(): boolean;
  function HasVisibleInvSlot(slot: number): boolean;
  function IsAccountBankEnabled(): boolean;
  function IsCharacterBankEnabled(): boolean;
  function IsDisplayRaceNative(): boolean;
  function IsExpansionLandingPageUnlockedForPlayer(expansionID: number): boolean;
  function IsMirrorImage(): boolean;
  function IsPlayerEligibleForNPE(): LuaMultiReturn<[boolean, string]>;
  function IsPlayerEligibleForNPEv2(): LuaMultiReturn<[boolean, string]>;
  function IsPlayerInChromieTime(): boolean;
  function IsPlayerInRPE(): boolean;
  function IsPlayerInTimerunningHeroicWorldTier(): boolean;
  function IsPlayerNPERestricted(): boolean;
  function IsReturningCharacter(): boolean;
  function IsSelfFoundActive(): boolean;
  function IsTradingPostAvailable(): boolean;
  function IsTravelersLogAvailable(): boolean;
  function IsTutorialsTabAvailable(): boolean;
  function ShouldDisplaySurname(): boolean;
}
declare namespace C_PlayerInteractionManager {
  function ClearInteraction(type?: Enum.PlayerInteractionType): void;
  function ConfirmationInteraction(type?: Enum.PlayerInteractionType): void;
  function InteractUnit(unit: string, exactMatch?: boolean, looseTargeting?: boolean): boolean;
  function IsInteractingWithNpcOfType(type: Enum.PlayerInteractionType): boolean;
  function IsReplacingUnit(): boolean;
  function IsValidNPCInteraction(type: Enum.PlayerInteractionType): boolean;
  function ReopenInteraction(): void;
  function ShardTransferConfirm(): void;
}
declare namespace C_PlayerMentorship {
  function GetMentorLevelRequirement(): number | undefined;
  function GetMentorRequirements(): LuaMultiReturn<[number[], number[], number]>;
  function GetMentorshipStatus(playerLocation: any): Enum.PlayerMentorshipStatus;
  function IsActivePlayerConsideredNewcomer(): boolean;
  function IsMentorRestricted(): boolean;
}
declare namespace C_ProfSpecs {
  function CanRefundPath(pathID: number, configID: number): boolean;
  function CanUnlockTab(tabTreeID: number, configID: number): boolean;
  function GetChildrenForPath(pathID: number): number[];
  function GetConfigIDForSkillLine(skillLineID: number): number;
  function GetCurrencyInfoForSkillLine(skillLineID: number): WoW.SpecializationCurrencyInfo;
  function GetDefaultSpecSkillLine(): number | undefined;
  function GetDescriptionForPath(pathID: number): string;
  function GetDescriptionForPerk(perkID: number): string;
  function GetEntryIDForPerk(perkID: number): number;
  function GetNewSpecReminderProfName(): string | undefined;
  function GetPerksForPath(pathID: number): WoW.SpecPerkInfo[];
  function GetRootPathForTab(tabTreeID: number): number | undefined;
  function GetSourceTextForPath(pathID: number, configID: number): string;
  function GetSpecTabIDsForSkillLine(skillLineID: number): number[];
  function GetSpecTabInfo(): WoW.SpecializationTabInfo;
  function GetSpendCurrencyForPath(pathID: number): number | undefined;
  function GetSpendEntryForPath(pathID: number): number;
  function GetStateForPath(pathID: number, configID: number): Enum.ProfessionsSpecPathState;
  function GetStateForPerk(perkID: number, configID: number): Enum.ProfessionsSpecPerkState;
  function GetStateForTab(tabTreeID: number, configID: number): Enum.ProfessionsSpecTabState;
  function GetTabInfo(tabTreeID: number): WoW.ProfTabInfo | undefined;
  function GetUnlockEntryForPath(pathID: number): number;
  function GetUnlockRankForPerk(perkID: number): number | undefined;
  function ShouldShowPointsReminder(): boolean;
  function ShouldShowPointsReminderForSkillLine(skillLineID: number): boolean;
  function ShouldShowSpecTab(): boolean;
  function SkillLineHasSpecialization(skillLineID: number): boolean;
}
declare namespace C_PvP {
  function ArePvpTalentsUnlocked(): boolean;
  function AreTrainingGroundsEnabled(): boolean;
  function CanDisplayDeaths(): boolean;
  function CanDisplayHonorableKills(): boolean;
  function CanPlayerUseRatedPVPUI(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUseTrainingGroundsUI(): LuaMultiReturn<[boolean, string]>;
  function CanSurrenderArena(): boolean;
  function CanToggleWarMode(toggle: boolean): boolean;
  function CanToggleWarModeInArea(): boolean;
  function DoesMatchOutcomeAffectRating(): boolean;
  function GetActiveBrawlInfo(): WoW.PvpBrawlInfo | undefined;
  function GetActiveMatchBracket(): number;
  function GetActiveMatchDuration(): number;
  function GetActiveMatchState(): Enum.PvPMatchState;
  function GetActiveMatchWinner(): number;
  function GetArenaCrowdControlDuration(playerToken: string): LuaDurationObject;
  /** Secret: SecretWhenLossOfControlInfoRestricted. */
  function GetArenaCrowdControlInfo(playerToken: string): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  /** Secret: SecretReturns. */
  function GetArenaOpponentSpec(index: number): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  function GetArenaRewards(teamSize: number): LuaMultiReturn<[number | undefined, number | undefined, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetArenaSkirmishRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetAssignedSpecForBattlefieldQueue(queueID: number): number | undefined;
  /** If nil is returned, PVP_BRAWL_INFO_UPDATED event will be sent when the data is ready. */
  function GetAvailableBrawlInfo(): WoW.PvpBrawlInfo | undefined;
  function GetBattlefieldFlagPosition(flagIndex: number, uiMapId: number): LuaMultiReturn<[number | undefined, number | undefined, number]>;
  function GetBattlefieldVehicleInfo(vehicleIndex: number, uiMapID: number): WoW.BattlefieldVehicleInfo | undefined;
  function GetBattlefieldVehicles(uiMapID: number): WoW.BattlefieldVehicleInfo[] | undefined;
  function GetBattlegroundInfo(battlegroundIndex: number): WoW.BattlegroundInfo | undefined;
  function GetBrawlRewards(brawlType: Enum.BrawlType): LuaMultiReturn<[number | undefined, number | undefined, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined, boolean | undefined]>;
  function GetBrawlSoloRBGMinItemLevel(): number;
  function GetCustomVictoryStatID(): number;
  function GetGlobalPvpScalingInfoForSpecID(specializationID: number): WoW.PvpScalingData[] | undefined;
  function GetHonorRewardInfo(honorLevel: number): WoW.HonorRewardInfo | undefined;
  function GetLevelUpBattlegrounds(level: number): WoW.LevelUpBattlegroundInfo[];
  function GetMatchPVPStatColumn(pvpStatID: number): WoW.MatchPVPStatColumn | undefined;
  function GetMatchPVPStatColumns(): WoW.MatchPVPStatColumn[];
  function GetNextHonorLevelForReward(honorLevel: number): number | undefined;
  function GetOutdoorPvPWaitTime(uiMapID: number): number;
  function GetPVPActiveMatchPersonalRatedInfo(): WoW.PVPPersonalRatedInfo | undefined;
  function GetPVPActiveRatedMatchDeserterPenalty(): WoW.RatedMatchDeserterPenalty | undefined;
  function GetPVPSeasonRewardAchievementID(): number | undefined;
  function GetPersonalRatedBGBlitzSpecStats(): WoW.RatedBGBlitzSpecStats | undefined;
  function GetPersonalRatedSoloShuffleSpecStats(): WoW.RatedSoloShuffleSpecStats | undefined;
  function GetPostMatchCurrencyRewards(): WoW.PVPPostMatchCurrencyReward[];
  function GetPostMatchItemRewards(): WoW.PVPPostMatchItemReward[];
  function GetPvpTalentsUnlockedLevel(): number;
  function GetPvpTierID(tierEnum: number, bracketEnum: number): number | undefined;
  function GetPvpTierInfo(tierID: number): WoW.PvpTierInfo | undefined;
  function GetRandomBGInfo(): WoW.RandomBGInfo;
  function GetRandomBGRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRandomEpicBGInfo(): WoW.RandomBGInfo;
  function GetRandomEpicBGRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRandomTrainingGroundArenaRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRandomTrainingGroundBGRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRatedBGRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRatedSoloRBGMinItemLevel(): number;
  function GetRatedSoloRBGRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRatedSoloShuffleMinItemLevel(): number;
  function GetRatedSoloShuffleRewards(): LuaMultiReturn<[number, number, WoW.BattlefieldItemReward[] | undefined, WoW.BattlefieldCurrencyReward[] | undefined, WoW.RoleShortageReward | undefined]>;
  function GetRewardItemLevelsByTierEnum(pvpTierEnum: number): LuaMultiReturn<[number, number]>;
  /** Secret: SecretInActivePvPMatch. */
  function GetScoreInfo(offsetIndex: number): MaybeSecret<WoW.PVPScoreInfo> | undefined;
  /** Secret: SecretInActivePvPMatch. */
  function GetScoreInfoByPlayerGuid(guid: string): MaybeSecret<WoW.PVPScoreInfo> | undefined;
  function GetSeasonBestInfo(): LuaMultiReturn<[number, number | undefined]>;
  function GetSkirmishInfo(pvpBracket: number): WoW.BattlemasterListInfo | undefined;
  function GetSpecialEventBrawlInfo(): WoW.PvpBrawlInfo | undefined;
  function GetTeamInfo(factionIndex: number): WoW.PVPTeamInfo | undefined;
  function GetTrainingGrounds(): WoW.BattlegroundInfo[];
  function GetUIDisplaySeason(): number;
  function GetWarModeRewardBonus(): number;
  function GetWarModeRewardBonusDefault(): number;
  function GetWeeklyChestInfo(): LuaMultiReturn<[boolean, boolean, boolean, number]>;
  function GetZonePVPInfo(): LuaMultiReturn<[string | undefined, boolean | undefined, string | undefined]>;
  function HasArenaSkirmishWinToday(): boolean;
  /** Returns true if a match is either active or complete. */
  function HasMatchStarted(): boolean;
  function HasRandomTrainingGroundArenaWinToday(): boolean;
  function HasRandomTrainingGroundBGWinToday(): boolean;
  function IsActiveBattlefield(): boolean;
  function IsActiveMatchRegistered(): boolean;
  function IsArena(): boolean;
  function IsBattleground(): boolean;
  function IsBattlegroundEnlistmentBonusActive(): LuaMultiReturn<[boolean, boolean]>;
  function IsBrawlSoloRBG(): boolean;
  function IsBrawlSoloShuffle(): boolean;
  function IsInBrawl(): boolean;
  function IsInRatedMatchWithDeserterPenalty(): boolean;
  function IsMatchActive(): boolean;
  function IsMatchComplete(): boolean;
  function IsMatchConsideredArena(): boolean;
  function IsMatchFactional(): boolean;
  function IsPVPMap(): boolean;
  function IsRatedArena(): boolean;
  function IsRatedBattleground(): boolean;
  function IsRatedMap(): boolean;
  function IsRatedSoloRBG(): boolean;
  function IsRatedSoloShuffle(): boolean;
  function IsSoloRBG(): boolean;
  function IsSoloShuffle(): boolean;
  function IsSubZonePVPPOI(): boolean;
  function IsTrainingGroundsArena(lfgDungeonsID: number): boolean;
  function IsTrainingGroundsBG(lfgDungeonsID: number): boolean;
  function IsWarModeActive(): boolean;
  function IsWarModeDesired(): boolean;
  function IsWarModeFeatureEnabled(): boolean;
  function JoinBattlefield(battlemasterListId: number): void;
  function JoinBrawl(isSpecialBrawl?: boolean): void;
  function JoinRandomTrainingGroundArena(): void;
  function JoinRandomTrainingGroundBG(): void;
  function JoinRatedBGBlitz(): void;
  function JoinTrainingGround(trainingGroundID: number): void;
  function RequestCrowdControlSpell(playerToken: string): void;
  function SetPVP(enablePVP?: boolean): void;
  function SetWarModeDesired(warModeDesired: boolean): void;
  function StartSoloRBGWarGameByName(args: string): number;
  function StartSpectatorSoloRBGWarGame(opaqueID1: number, opaqueID2: number, specifiedMap: string, tournamentRules: boolean): number;
  function TogglePVP(): void;
  function ToggleWarMode(): void;
}
declare namespace C_QuestHub {
  function IsAreaPOICurrentlyRelatedToHub(areaPoiID: number, hubAreaPoiID: number): boolean;
  function IsQuestCurrentlyRelatedToHub(questID: number, hubAreaPoiID: number): boolean;
}
declare namespace C_QuestInfoSystem {
  function GetQuestClassification(questID?: number, questInfoID?: number): Enum.QuestClassification;
  function GetQuestHasShortExpirationWarning(questID?: number): boolean;
  function GetQuestLogRewardFavor(questID?: number, clampFavorToCycleCap?: boolean): number;
  function GetQuestRewardCurrencies(questID?: number): WoW.QuestRewardCurrencyInfo[] | undefined;
  function GetQuestRewardSpellInfo(questID: number | undefined, spellID: number): WoW.QuestRewardSpellInfo | undefined;
  function GetQuestRewardSpells(questID?: number): number[] | undefined;
  function GetQuestShouldToastCompletion(questID?: number): boolean;
  function HasQuestRewardCurrencies(questID?: number): boolean;
  function HasQuestRewardSpells(questID?: number): boolean;
}
declare namespace C_QuestItemUse {
  function CanUseQuestItemOnObject(item: any, unit: string, checkRange?: boolean): boolean;
}
declare namespace C_QuestLine {
  function GetAvailableQuestLines(uiMapID: number): WoW.QuestLineInfo[];
  function GetForceVisibleQuests(uiMapID: number): number[];
  function GetQuestLineInfo(questID: number, uiMapID?: number, displayableOnly?: boolean): WoW.QuestLineInfo | undefined;
  function GetQuestLineQuests(questLineID: number): number[];
  function IsComplete(questLineID: number): boolean;
  function QuestLineIgnoresAccountCompletedFiltering(uiMapID: number, questLineID: number): boolean;
  function RequestQuestLinesForMap(uiMapID: number): void;
}
declare namespace C_QuestLog {
  function AbandonQuest(): void;
  function AddQuestWatch(questID: number): boolean;
  function AddWorldQuestWatch(questID: number, watchType?: Enum.QuestWatchType): boolean;
  function CanAbandonQuest(questID: number): boolean;
  function DoesQuestAwardReputationWithFaction(questID: number, targetFactionID: number): boolean;
  function GetAbandonQuest(): number;
  function GetAbandonQuestItems(): number[] | undefined;
  function GetActivePreyQuest(): number | undefined;
  function GetActiveThreatMaps(): number[] | undefined;
  function GetAllCompletedQuestIDs(): number[];
  function GetBountiesForMapID(uiMapID: number): WoW.BountyInfo[] | undefined;
  function GetBountySetInfoForMapID(uiMapID: number): LuaMultiReturn<[Enum.MapOverlayDisplayLocation | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetDistanceSqToQuest(questID: number): LuaMultiReturn<[number | undefined, boolean | undefined]>;
  function GetHeaderIndexForQuest(questID: number): number | undefined;
  function GetInfo(questLogIndex: number): WoW.QuestInfo | undefined;
  /** Only returns a log index for actual quests, not headers */
  function GetLogIndexForQuestID(questID: number): number | undefined;
  function GetMapForQuestPOIs(): number;
  /** This is the maximum number of quests a player can be on, including hidden quests, world quests, emissaries etc */
  function GetMaxNumQuests(): number;
  /** This is the maximum number of standard quests a player can accept. These are quests that are normally visible in the quest log. */
  function GetMaxNumQuestsCanAccept(): number;
  function GetNextWaypoint(questID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  function GetNextWaypointForMap(questID: number, uiMapID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetNextWaypointText(questID: number): string | undefined;
  function GetNumQuestLogEntries(): LuaMultiReturn<[number, number]>;
  function GetNumQuestObjectives(questID: number): number;
  function GetNumQuestWatches(): number;
  function GetNumWorldQuestWatches(): number;
  function GetQuestAdditionalHighlights(questID: number): LuaMultiReturn<[number, boolean, boolean, boolean, boolean]>;
  function GetQuestDetailsTheme(questID: number): WoW.QuestTheme | undefined;
  function GetQuestDifficultyLevel(questID: number): number;
  /** Only returns a questID for actual quests, not headers */
  function GetQuestIDForLogIndex(questLogIndex: number): number | undefined;
  function GetQuestIDForQuestWatchIndex(questWatchIndex: number): number | undefined;
  function GetQuestIDForWorldQuestWatchIndex(questWatchIndex: number): number | undefined;
  function GetQuestLogMajorFactionReputationRewards(questID: number): WoW.QuestRewardReputationInfo[] | undefined;
  function GetQuestLogPortraitGiver(questLogIndex?: number): LuaMultiReturn<[number | undefined, string | undefined, string | undefined, number | undefined, number | undefined]>;
  function GetQuestObjectives(questID: number): WoW.QuestObjectiveInfo[] | undefined;
  function GetQuestRewardCurrencies(questID: number): WoW.QuestRewardCurrencyInfo[];
  function GetQuestRewardCurrencyInfo(questID: number, currencyIndex: number, isChoice: boolean): WoW.QuestRewardCurrencyInfo | undefined;
  function GetQuestTagInfo(questID: number): WoW.QuestTagInfo | undefined;
  function GetQuestTimers(): WoW.QuestTimerInfo[];
  function GetQuestType(questID: number): number | undefined;
  function GetQuestWatchType(questID: number): Enum.QuestWatchType | undefined;
  function GetQuestsOnMap(uiMapID: number): WoW.QuestPOIMapInfo[] | undefined;
  /** Uses the selected quest if no questID is provided */
  function GetRequiredMoney(questID?: number): number;
  function GetSelectedQuest(): number;
  function GetSuggestedGroupSize(questID: number): number;
  function GetTimeAllowed(questID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  /** Returns a valid title for anything that is in the quest log. */
  function GetTitleForLogIndex(questLogIndex: number): string | undefined;
  /** Only returns a valid title for quests, header titles cannot be discovered using this. */
  function GetTitleForQuestID(questID: number): string | undefined;
  function GetTrivialRange(): number;
  function GetZoneStoryInfo(uiMapID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function HasActiveThreats(): boolean;
  function IsAccountQuest(questID: number): boolean;
  function IsComplete(questID: number): boolean;
  function IsEliteQuest(questID: number): boolean;
  function IsFailed(questID: number): boolean;
  function IsImportantQuest(questID: number): boolean;
  function IsMetaQuest(questID: number): boolean;
  function IsOnMap(questID: number): LuaMultiReturn<[boolean, boolean]>;
  function IsOnQuest(questID: number): boolean;
  function IsPushableQuest(questID: number): boolean;
  function IsQuestBounty(questID: number): boolean;
  function IsQuestCalling(questID: number): boolean;
  function IsQuestCriteriaForBounty(questID: number, bountyQuestID: number): boolean;
  function IsQuestDisabledForSession(questID: number): boolean;
  function IsQuestFlaggedCompleted(questID: number): boolean;
  function IsQuestFlaggedCompletedOnAccount(questID: number): boolean;
  function IsQuestFromContentPush(questID: number): boolean;
  function IsQuestInvasion(questID: number): boolean;
  function IsQuestReplayable(questID: number): boolean;
  function IsQuestReplayedRecently(questID: number): boolean;
  function IsQuestTask(questID: number): boolean;
  function IsQuestTrivial(questID: number): boolean;
  function IsRepeatableQuest(questID: number): boolean;
  function IsThreatQuest(questID: number): boolean;
  function IsUnitOnQuest(unit: string, questID: number): boolean;
  function IsWorldQuest(questID: number): boolean;
  /** Tests whether a quest is eligible for warmode bonuses (e.g. most world quests, some daily quests */
  function QuestCanHaveWarModeBonus(questID: number): boolean;
  function QuestContainsFirstTimeRepBonusForPlayer(questID: number): boolean;
  function QuestHasQuestSessionBonus(questID: number): boolean;
  /** Tests whether a quest in the player's quest log that is eligible for warmode bonuses (see 'QuestCanHaveWarModeBOnus') has been completed in warmode (including accepting it) */
  function QuestHasWarModeBonus(questID: number): boolean;
  function QuestIgnoresAccountCompletedFiltering(questID: number): boolean;
  function ReadyForTurnIn(questID: number): boolean | undefined;
  function RemoveQuestWatch(questID: number): boolean;
  function RemoveWorldQuestWatch(questID: number): boolean;
  function RequestLoadQuestByID(questID: number): void;
  function SetAbandonQuest(): void;
  function SetMapForQuestPOIs(uiMapID: number): void;
  function SetSelectedQuest(questID: number): void;
  function ShouldDisplayTimeRemaining(questID: number): boolean;
  function ShouldShowQuestRewards(questID: number): boolean;
  function SortQuestWatches(): void;
  function UnitIsRelatedToActiveQuest(unit: string): boolean;
  function UpdateCampaignHeaders(): void;
}
declare namespace C_QuestOffer {
  function GetHideRequiredItems(): boolean;
  function GetQuestOfferMajorFactionReputationRewards(): WoW.QuestRewardReputationInfo[] | undefined;
  function GetQuestRequiredCurrencyInfo(questRewardIndex: number): WoW.QuestRequiredCurrencyInfo | undefined;
  function GetQuestRewardCurrencyInfo(questInfoType: string, questRewardIndex: number): WoW.QuestRewardCurrencyInfo | undefined;
}
declare namespace C_QuestSession {
  function CanStart(): boolean;
  function CanStop(): boolean;
  function Exists(): boolean;
  function GetAvailableSessionCommand(): Enum.QuestSessionCommand;
  function GetPendingCommand(): Enum.QuestSessionCommand;
  function GetProposedMaxLevelForSession(): number;
  function GetSessionBeginDetails(): WoW.QuestSessionPlayerDetails | undefined;
  function GetSuperTrackedQuest(): number | undefined;
  function HasJoined(): boolean;
  function HasPendingCommand(): boolean;
  function RequestSessionStart(): void;
  function RequestSessionStop(): void;
  function SendSessionBeginResponse(beginSession: boolean): void;
  function SetQuestIsSuperTracked(questID: number, superTrack: boolean): void;
}
declare namespace C_RaidLocks {
  function GetRedirectedDifficultyID(mapID: number, difficultyID: number): number;
  function IsEncounterComplete(mapID: number, encounterID: number, difficultyID?: number): boolean;
  function IsRaidLockExtendFeatureEnabled(): boolean;
  function IsRaidLockExtendFeatureSupported(): boolean;
}
declare namespace C_RecentAllies {
  function CanSetRecentAllyNote(characterGUID: string): boolean;
  function GetRecentAllies(): WoW.RecentAllyData[];
  function GetRecentAllyByFullName(fullCharacterName: string): WoW.RecentAllyData | undefined;
  function GetRecentAllyByGUID(characterGUID: string): WoW.RecentAllyData | undefined;
  function IsInteractionCategoryFilterSupportedForCurrentGameType(interactionCategoryFilter: Enum.RecentAlliesInteractionCategoryFilter): boolean;
  function IsRecentAllyByFullName(fullCharacterName: string): boolean;
  function IsRecentAllyByGUID(characterGUID: string): boolean;
  function IsRecentAllyDataReady(): boolean;
  function IsRecentAllyPinned(characterGUID: string): boolean;
  function IsSystemEnabled(): boolean;
  function IsSystemSupported(): boolean;
  function SearchRecentAllies(searchInfo: WoW.RecentAlliesSearchInfo): WoW.RecentAllyData[];
  function SetRecentAllyNote(characterGUID: string, note: string): void;
  function SetRecentAllyPinned(characterGUID: string, isPinned: boolean): void;
  function TryRequestRecentAlliesData(): void;
}
declare namespace C_RecruitAFriend {
  function CanSummonFriend(guid: string): LuaMultiReturn<[boolean | undefined, Enum.RecruitAFriendFailure | undefined]>;
  function ClaimActivityReward(activityID: number, acceptanceID: any): boolean;
  function ClaimNextReward(rafVersion?: Enum.RecruitAFriendRewardsVersion): boolean;
  function GenerateRecruitmentLink(): boolean;
  function GetRAFInfo(): WoW.RafInfo;
  function GetRAFSystemInfo(): WoW.RafSystemInfo;
  function GetRecruitActivityRequirementsText(activityID: number, acceptanceID: any): string[];
  function GetRecruitInfo(): LuaMultiReturn<[boolean, number]>;
  function GetSummonFriendCooldown(): LuaMultiReturn<[number, number, boolean]>;
  function IsRecruitAFriendLinked(guid: string): boolean;
  function IsRecruitingEnabled(): boolean;
  function IsSystemEnabled(): boolean;
  function IsSystemSupported(): boolean;
  function RemoveRAFRecruit(wowAccountGUID: string): boolean;
  function RequestUpdatedRecruitmentInfo(): boolean;
  function SummonFriend(target: string, name: string): void;
}
declare namespace C_RemixArtifactUI {
  function ClearRemixArtifactItem(): void;
  function GetAppearanceInfoByID(artifactAppearanceID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetArtifactArtInfo(): WoW.RemixArtifactArtInfo | undefined;
  function GetArtifactItemInfo(): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, number | undefined, boolean | undefined]>;
  function GetCurrArtifactItemID(): number | undefined;
  function GetCurrItemSpecIndex(): number | undefined;
  function GetCurrTraitTreeID(): number | undefined;
  function ItemInSlotIsRemixArtifact(invSlot: number): boolean;
}
declare namespace C_ReportSystem {
  function CanReportPlayer(playerLocation: any): boolean;
  function CanReportPlayerForLanguage(playerLocation: any): boolean;
  function GetMajorCategoriesForReportType(reportType: Enum.ReportType): Enum.ReportMajorCategory[];
  function GetMajorCategoryString(majorCategory: Enum.ReportMajorCategory): string;
  function GetMinorCategoriesForReportTypeAndMajorCategory(reportType: Enum.ReportType, majorCategory: Enum.ReportMajorCategory): Enum.ReportMinorCategory[];
  function GetMinorCategoryString(minorCategory: Enum.ReportMinorCategory): string;
  function ReportServerLag(): void;
  function ReportStuckInCombat(): void;
  function RequiresScreenshotForReportType(reportType: Enum.ReportType, majorCategory: Enum.ReportMajorCategory): boolean;
  /** Not allowed to be called by addons */
  function SendReport(reportInfo: any, playerLocation?: any): void;
  function SetScreenshotPreviewTexture(textureObject: Texture): void;
  function TakeReportScreenshot(): void;
}
declare namespace C_Reputation {
  function AreLegacyReputationsShown(): boolean;
  function CollapseAllFactionHeaders(): void;
  function CollapseFactionHeader(factionSortIndex: number): void;
  function ExpandAllFactionHeaders(): void;
  function ExpandFactionHeader(factionSortIndex: number): void;
  function GetFactionDataByID(factionID: number): WoW.FactionData | undefined;
  function GetFactionDataByIndex(factionSortIndex: number): WoW.FactionData | undefined;
  function GetFactionParagonInfo(factionID: number): LuaMultiReturn<[number | undefined, number | undefined, number | undefined, boolean | undefined, boolean | undefined, number | undefined]>;
  function GetGuildFactionData(): WoW.FactionData | undefined;
  function GetGuildRepExpirationTime(): number | undefined;
  function GetNumFactions(): number;
  function GetReputationSortType(): Enum.ReputationSortType;
  function GetSelectedFaction(): number;
  function GetWatchedFactionData(): WoW.FactionData | undefined;
  function IsAccountWideReputation(factionID: number): boolean;
  function IsFactionActive(factionSortIndex: number): boolean;
  function IsFactionParagon(factionID: number): boolean;
  function IsFactionParagonForCurrentPlayer(factionID: number): boolean;
  function IsMajorFaction(factionID: number): boolean;
  function RequestFactionParagonPreloadRewardData(factionID: number): void;
  function SetFactionActive(factionSortIndex: number, setActive: boolean): void;
  function SetLegacyReputationsShown(showLegacyReputations: boolean): void;
  function SetReputationSortType(sortType: Enum.ReputationSortType): void;
  function SetSelectedFaction(factionSortIndex: number): void;
  function SetWatchedFactionByID(factionID: number): void;
  function SetWatchedFactionByIndex(factionSortIndex: number): void;
  function ToggleFactionAtWar(factionSortIndex: number): void;
}
declare namespace C_ResearchInfo {
  function GetDigSitesForMap(uiMapID: number): WoW.DigSiteMapInfo[];
}
declare namespace C_RestrictedActions {
  /** Returns true if the calling context has permissions to call protected functions on the supplied object. */
  function CheckAllowProtectedFunctions(object: FrameScriptObject, silent?: boolean): boolean;
  /** Returns the current state of an addon restriction type. */
  function GetAddOnRestrictionState(type: Enum.AddOnRestrictionType): Enum.AddOnRestrictionState;
  function InCombatLockdown(): boolean;
  /** Returns true if an addon restriction type is in an active state. Will always return false during dispatch of ADDON_RESTRICTION_STATE_CHANGED. */
  function IsAddOnRestrictionActive(type: Enum.AddOnRestrictionType): boolean;
}
declare namespace C_Roleset {
  /** Sets or clears both blocklist and allowlist filters atomically with a single visibility reevaluation. Pass an empty table to clear the corresponding filter. Blocked for tainted callers while in combat lockdown. */
  function ApplyRolesetFilters(blockedRolesets: string[], allowedRolesets: string[]): void;
  /** Returns the rolesets in the currently active allowlist. */
  function GetActiveAllowedRolesets(): string[];
  /** Returns the rolesets in the currently active blocklist. */
  function GetActiveBlockedRolesets(): string[];
}
declare namespace C_ScenarioInfo {
  function GetCriteriaInfo(criteriaIndex: number): WoW.ScenarioCriteriaInfo | undefined;
  function GetCriteriaInfoByStep(stepID: number, criteriaIndex: number): WoW.ScenarioCriteriaInfo | undefined;
  function GetDisplayInfo(): WoW.ScenarioDisplayInfo | undefined;
  function GetJailersTowerTypeString(runType: Enum.JailersTowerType): string | undefined;
  function GetScenarioIconInfo(uiMapID: number): WoW.ScenarioIconInfo[] | undefined;
  function GetScenarioInfo(): WoW.ScenarioInformation | undefined;
  function GetScenarioStepInfo(scenarioStepID?: number): WoW.ScenarioStepInfo | undefined;
  /** Returns list of active challenge spells if inside a tiered entrance scenario */
  function GetTieredEntranceActiveSpells(): number[] | undefined;
  /** Secret: SecretWhenUnitIdentityRestricted. */
  function GetUnitCriteriaProgressValues(unit: string): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined, MaybeSecret<string> | undefined]>;
  function IsTieredEntranceScenario(): boolean;
}
declare namespace C_ScrappingMachineUI {
  function CloseScrappingMachine(): void;
  function DropPendingScrapItemFromCursor(index: number): void;
  function GetCurrentPendingScrapItemLocationByIndex(index: number): any | undefined;
  function GetScrapSpellID(): number;
  function GetScrappingMachineName(): string | undefined;
  function HasScrappableItems(): boolean;
  function RemoveAllScrapItems(): void;
  function RemoveCurrentScrappingItem(): void;
  function RemoveItemToScrap(index: number): void;
  function ScrapItems(): void;
  function ValidateScrappingList(): void;
}
declare namespace C_ScriptedAnimations {
  function GetAllScriptedAnimationEffects(): WoW.ScriptedAnimationEffect[];
}
declare namespace C_SeasonInfo {
  function GetCurrentDisplaySeasonExpansion(): number | undefined;
  function GetCurrentDisplaySeasonID(): number;
  function GetTimeUntilCurrentPVPSeasonEnd(): number;
}
declare namespace C_Secrets {
  /** Returns true if queries to compare two input unit tokens are permitted. If this returns false, APIs guarded by the RequiresComparableUnitTokens predicate will fail. */
  function CanCompareUnitTokens(unit1: string, unit2: string): boolean;
  /** Queries the base secrecy for a power type. */
  function GetPowerTypeSecrecy(powerType: Enum.PowerType): Enum.SecrecyLevel;
  /** Queries the base secrecy for a spell if queried as an aura. */
  function GetSpellAuraSecrecy(spellIdentifier: string | number): Enum.SecrecyLevel;
  /** Queries the base secrecy for a spell if queried as a cast. */
  function GetSpellCastSecrecy(spellIdentifier: string | number): Enum.SecrecyLevel;
  /** Queries the base secrecy for a spell if queried as a cooldown. */
  function GetSpellCooldownSecrecy(spellIdentifier: string | number): Enum.SecrecyLevel;
  /** Returns true if this client build has secret value restrictions enabled. If false, all APIs that are tagged as potentially returning secrets will never do so. */
  function HasSecretRestrictions(): boolean;
  /** Returns true if a given action bar slot ID will produce secret values for cooldowns if queried. */
  function ShouldActionCooldownBeSecret(actionID: number): boolean;
  /** Returns true if queries for aura data will generally produce secret values. */
  function ShouldAurasBeSecret(): boolean;
  /** Returns true if queries for cooldown data will generally produce secret values. */
  function ShouldCooldownsBeSecret(): boolean;
  /** Returns true if a given spell identifier would, if applied as an aura, produce secret values when queried. */
  function ShouldSpellAuraBeSecret(spellIdentifier: string | number): boolean;
  /** Returns true if a given spellbook item will produce secret values for cooldowns if queried. */
  function ShouldSpellBookItemCooldownBeSecret(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if a given spell identifier will produce secret values for cooldowns if queried. */
  function ShouldSpellCooldownBeSecret(spellIdentifier: string | number): boolean;
  /** Returns true if information about a totem slot will produce secret values if queried. */
  function ShouldTotemSlotBeSecret(slot: number): boolean;
  /** Returns true if information about a spell when associated with a totem slot will produce secret values if queried. */
  function ShouldTotemSpellBeSecret(spellID: number): boolean;
  /** Returns true if a given aura index will produce secret values if queried. */
  function ShouldUnitAuraIndexBeSecret(unit: string, index: number, filter?: any): boolean;
  /** Returns true if a given aura instance ID will produce secret values if queried. */
  function ShouldUnitAuraInstanceBeSecret(unit: string, auraInstanceID: number): boolean;
  /** Returns true if a given aura slot ID will produce secret values if queried. */
  function ShouldUnitAuraSlotBeSecret(unit: string, slot: number): boolean;
  /** Returns true if queries that compare units will produce secret values. */
  function ShouldUnitComparisonBeSecret(unit1: string, unit2: string): boolean;
  /** Returns true if queries for maximum unit health will produce secret values. */
  function ShouldUnitHealthMaxBeSecret(unit: string): boolean;
  /** Returns true if queries for unit identity (such as name or GUID) will produce secret values. */
  function ShouldUnitIdentityBeSecret(unit: string): boolean;
  /** Returns true if queries for unit power will produce secret values. */
  function ShouldUnitPowerBeSecret(unit: string, powerType?: Enum.PowerType): boolean;
  /** Returns true if queries for maximum unit power will produce secret values. */
  function ShouldUnitPowerMaxBeSecret(unit: string, powerType?: Enum.PowerType): boolean;
  /** Returns true if queries for spell casting information for a unit would produce secret values when queried. */
  function ShouldUnitSpellCastBeSecret(unit: string, spellIdentifier: string | number): boolean;
  /** Returns true if queries for spell casting information for a specific unit will generally produce secret values. */
  function ShouldUnitSpellCastingBeSecret(unit: string): boolean;
  /** Returns true if queries for unit statistics will produce secret values. */
  function ShouldUnitStatsBeSecret(): boolean;
  /** Returns true if queries for unit threat status will produce secret values. */
  function ShouldUnitThreatStateBeSecret(unit: string, mobUnit?: string): boolean;
  /** Returns true if queries for unit threat values will produce secret values. */
  function ShouldUnitThreatValuesBeSecret(unit: string, mobUnit: string): boolean;
}
declare namespace C_SecureTransfer {
  function AcceptTrade(): void;
  function Cancel(): void;
  function CompleteHousingPurchase(): void;
  function CompleteHousingVCPurchase(): void;
  function GetHousingPurchaseCost(): number;
  function GetHousingPurchaseQuantity(): number;
  function GetHousingVCPurchaseProductID(): number;
  function GetMailReceiveInfo(): WoW.MailReceiveInfo;
  function GetMailSendInfo(): WoW.MailSendInfo;
  function GetTradePartner(): string | undefined;
  function SendMail(): void;
  function ShouldShowTradeOfferWarning(): boolean;
  function ShouldShowTradeRMTWarning(): boolean;
  function TakeMailMoney(): void;
}
declare namespace C_SettingsUtil {
  function NotifySettingsLoaded(): void;
  function OpenSettingsPanel(openToCategoryID?: number, scrollToElementName?: string): void;
}
declare namespace C_SkillInfo {
  function AbandonSkill(skillLineID: number): void;
  function CollapseSkillHeader(index: number): void;
  function ExpandSkillHeader(index: number): void;
  function GetNumSkillLines(): number;
  function GetSelectedSkill(): number;
  function GetSkillLineInfo(index: number): WoW.SkillLineAttributes | undefined;
  function GetSkillLineInfoByID(ID: number): WoW.SkillLineAttributes | undefined;
  function SetSelectedSkill(index: number): void;
}
declare namespace C_SocialQueue {
  function IsSystemEnabled(): boolean;
  function IsSystemSupported(): boolean;
  function GetAllGroups(allowNonJoinable?: boolean, allowNonQueuedGroups?: boolean): string[];
  function GetConfig(): WoW.SocialQueueConfig | undefined;
  function GetGroupForPlayer(playerGUID: string): LuaMultiReturn<[string | undefined, boolean | undefined]>;
  function GetGroupInfo(groupGUID: string): LuaMultiReturn<[boolean | undefined, number | undefined, boolean | undefined, boolean | undefined, boolean | undefined, boolean | undefined, boolean | undefined, string | undefined]>;
  function GetGroupMembers(groupGUID: string): WoW.SocialQueuePlayerInfo[] | undefined;
  function GetGroupQueues(groupGUID: string): WoW.SocialQueueGroupQueueInfo[] | undefined;
  function RequestToJoin(groupGUID: string, applyAsTank?: boolean, applyAsHealer?: boolean, applyAsDamage?: boolean): boolean;
  function SignalToastDisplayed(groupGUID: string, priority: number): void;
}
declare namespace C_SocialRestrictions {
  function AcknowledgeAgeVerificationRestriction(): void;
  function AcknowledgeRegionalChatDisabled(): void;
  /** Returns true if the player meets all conditions that allow them to receive chat messages. */
  function CanReceiveChat(): boolean;
  /** Returns true if the player meets all conditions that allow them to send chat messages. */
  function CanSendChat(): boolean;
  /** Returns true if the account is restricted by the Age Verification feature. */
  function IsAgeVerificationRestricted(): boolean;
  /** Returns true if the Age Verification restriction is because the account belongs to a minor, as opposed to an adult who has not yet verified their age. */
  function IsAgeVerificationRestrictedMinor(): boolean;
  function IsChatDisabled(): boolean;
  function IsFriendsDisabled(): boolean;
  function IsMuted(): boolean;
  function IsSilenced(): boolean;
  function IsSquelched(): boolean;
  function SetChatDisabled(disabled: boolean): void;
}
declare namespace C_SocialUI {
  function IsSystemEnabled(): boolean;
}
declare namespace C_Soulbinds {
  function ActivateSoulbind(soulbindID: number): void;
  function CanActivateSoulbind(soulbindID: number): LuaMultiReturn<[boolean, string | undefined]>;
  function CanModifySoulbind(): boolean;
  function CanResetConduitsInSoulbind(soulbindID: number): LuaMultiReturn<[boolean, string | undefined]>;
  function CanSwitchActiveSoulbindTreeBranch(): boolean;
  function CloseUI(): void;
  function CommitPendingConduitsInSoulbind(soulbindID: number): void;
  function FindNodeIDActuallyInstalled(soulbindID: number, conduitID: number): number;
  function FindNodeIDAppearingInstalled(soulbindID: number, conduitID: number): number;
  function FindNodeIDPendingInstall(soulbindID: number, conduitID: number): number;
  function FindNodeIDPendingUninstall(soulbindID: number, conduitID: number): number;
  function GetActiveSoulbindID(): number;
  function GetConduitCollection(conduitType: Enum.SoulbindConduitType): WoW.ConduitCollectionData[];
  function GetConduitCollectionCount(): number;
  function GetConduitCollectionData(conduitID: number): WoW.ConduitCollectionData | undefined;
  function GetConduitCollectionDataAtCursor(): WoW.ConduitCollectionData | undefined;
  function GetConduitCollectionDataByVirtualID(virtualID: number): WoW.ConduitCollectionData | undefined;
  function GetConduitDisplayed(nodeID: number): number;
  function GetConduitHyperlink(conduitID: number, rank: number): string;
  function GetConduitIDPendingInstall(nodeID: number): number;
  function GetConduitQuality(conduitID: number, rank: number): number;
  function GetConduitRank(conduitID: number): number;
  function GetConduitSpellID(conduitID: number, conduitRank: number): number;
  function GetInstalledConduitID(nodeID: number): number;
  function GetNode(nodeID: number): WoW.SoulbindNode;
  function GetSoulbindData(soulbindID: number): WoW.SoulbindData;
  function GetSpecsAssignedToSoulbind(soulbindID: number): number[];
  function GetTree(treeID: number): WoW.SoulbindTree;
  function HasAnyInstalledConduitInSoulbind(soulbindID: number): boolean;
  function HasAnyPendingConduits(): boolean;
  function HasPendingConduitsInSoulbind(soulbindID: number): boolean;
  function IsConduitInstalled(nodeID: number): boolean;
  function IsConduitInstalledInSoulbind(soulbindID: number, conduitID: number): boolean;
  function IsItemConduitByItemInfo(itemInfo: string | number): boolean;
  function IsNodePendingModify(nodeID: number): boolean;
  function IsUnselectedConduitPendingInSoulbind(soulbindID: number): boolean;
  function ModifyNode(nodeID: number, conduitID: number, type: Enum.SoulbindConduitTransactionType): void;
  function SelectNode(nodeID: number): void;
  function UnmodifyNode(nodeID: number): void;
}
declare namespace C_Sound {
  function GetSoundScaledVolume(soundHandle: number): number;
  function IsPlaying(soundHandle: number): boolean;
  function PlayItemSound(soundType: any, itemLocation: any): void;
  function PlaySound(soundKitID: number, uiSoundSubType?: any, forceNoDuplicates?: boolean, runFinishCallback?: boolean, overridePriority?: number, volumeOverride?: number): LuaMultiReturn<[boolean | undefined, number | undefined]>;
  function PlaySoundWithOptions(params: WoW.PlaySoundParams): LuaMultiReturn<[boolean | undefined, number | undefined]>;
  function PlayVocalErrorSound(vocalErrorSoundID: any): void;
}
declare namespace C_SpecializationInfo {
  function CanPlayerUsePVPTalentUI(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUseTalentSpecUI(): LuaMultiReturn<[boolean, string]>;
  function CanPlayerUseTalentUI(): LuaMultiReturn<[boolean, string]>;
  function GetActiveSpecGroup(isInspect?: boolean, isPet?: boolean): number;
  function GetAllClassIDs(): number[];
  function GetAllSelectedPvpTalentIDs(): number[];
  function GetClassIDFromSpecID(specID: number): number | undefined;
  function GetCombatConfigIDForSpecGroup(groupIndex: number): number | undefined;
  function GetInspectSelectedPvpTalent(inspectedUnit: string, talentIndex: number): number | undefined;
  /** Secret: SecretWhenUnitIdentityRestricted. */
  function GetInspectSpecialization(unit: string): MaybeSecret<number>;
  function GetNumSpecializationsForClassID(classID: number): number;
  function GetPvpTalentAlertStatus(): LuaMultiReturn<[boolean, boolean]>;
  function GetPvpTalentInfo(talentID: number): WoW.PvpTalentInfo | undefined;
  function GetPvpTalentSlotInfo(talentIndex: number): WoW.PvpTalentSlotInfo | undefined;
  function GetPvpTalentSlotUnlockLevel(talentIndex: number): number | undefined;
  function GetPvpTalentUnlockLevel(talentID: number): number | undefined;
  function GetSpecIDs(specSetID: number): number[];
  function GetSpecialization(isInspect?: boolean, isPet?: boolean, specGroupIndex?: number): number;
  function GetSpecializationInfo(specializationIndex: number, isInspect?: boolean, isPet?: boolean, inspectTarget?: string, sex?: number, groupIndex?: number, classID?: number): LuaMultiReturn<[number, string | undefined, string | undefined, number | undefined, string | undefined, number | undefined, number, string | undefined, number, boolean]>;
  function GetSpecializationMasterySpells(specializationIndex: number, isInspect?: boolean, isPet?: boolean): number[];
  function GetSpellsDisplay(specializationID: number): number[];
  function GetTalentInfo(query: WoW.TalentInfoQuery): WoW.TalentInfoResult | undefined;
  function HasPlayerEarnedATalentPoint(): boolean;
  function IsInitialized(): boolean;
  function IsPvpTalentLocked(talentID: number): boolean;
  function IsSpecSelectionEnabled(classID: number): boolean;
  function MatchesCurrentSpecSet(specSetID: number): boolean;
  function SetActiveSpecGroup(groupIndex: number): void;
  function SetPetSpecialization(specIndex: number, petNumber?: number): void;
  function SetPvpTalentLocked(talentID: number, locked: boolean): void;
  function SetSpecialization(specIndex: number): boolean;
}
declare namespace C_Spell {
  /** Cancels the player's active auto repeat spell, if any */
  function CancelAutoRepeatSpell(): boolean;
  /** Cancel a temporary enchantment on an item */
  function CancelItemTempEnchantment(weaponSlot: Enum.WeaponSlot, enchantmentType: Enum.ItemEnchantType): void;
  function CancelSpellByID(spellID: number): void;
  /** Returns true if the spell exists, regardless of whether the player has learned it */
  function DoesSpellExist(spellIdentifier: string | number): boolean;
  /** Used in conjunction with SpellRangeCheckUpdate to inform the UI when a spell goes in or out of range with the current target. */
  function EnableSpellRangeCheck(spellIdentifier: string | number, enable: boolean): void;
  function GetAuraStatChanges(spellID: number): LuaMultiReturn<[number, WoW.PowerTypeChange[]]>;
  function GetBaseSpell(spellIdentifier: MaybeSecret<string | number>, spec?: number): number;
  function GetDeadlyDebuffInfo(spellIdentifier: MaybeSecret<string | number>): WoW.DeadlyDebuffInfo | undefined;
  /** Returns nil if the item is not found or on cooldown */
  function GetItemCooldown(itemID: MaybeSecret<number>): WoW.SpellCooldownInfo | undefined;
  function GetItemModifiedAppearancesApplied(spellID: number): number[];
  /** Searches for the most recent spellID and itemID that started a cooldown in this category Secret: SecretWhenCooldownsRestricted. */
  function GetLastCategoryCooldownSource(spellCategory: MaybeSecret<number>): LuaMultiReturn<[MaybeSecret<number> | undefined, MaybeSecret<number> | undefined]>;
  function GetMawPowerLinkBySpellID(spellID: MaybeSecret<string | number>): string | undefined;
  function GetMawPowerRarityInfoBySpellID(spellID: MaybeSecret<string | number>): LuaMultiReturn<[number | undefined, string | undefined]>;
  function GetOverrideSpell(spellIdentifier: string | number, spec?: number, onlyKnown?: boolean, ignoreOverrideSpellID?: number): number;
  function GetSchoolString(schoolMask: MaybeSecret<number>): string;
  /** Returns nil if spell is not found */
  function GetSpellAutoCast(spellIdentifier: MaybeSecret<string | number>): LuaMultiReturn<[boolean | undefined, boolean | undefined]>;
  /** Returns number of times a spell can be cast, typically based on availability of things like required reagent items; Returns 0 if spell is not found Secret: SecretWhenCooldownsRestricted. */
  function GetSpellCastCount(spellIdentifier: MaybeSecret<string | number>): MaybeSecret<number>;
  /** Returns a duration object describing the active recharge time for a spell. */
  function GetSpellChargeDuration(spellIdentifier: MaybeSecret<string | number>): LuaDurationObject | undefined;
  /** Returns a table of info about the charges of a charge-accumulating spell; May return nil if spell is not found or is not charge-based Secret: SecretWhenCooldownsRestricted. */
  function GetSpellCharges(spellIdentifier: MaybeSecret<string | number>): MaybeSecret<WoW.SpellChargeInfo> | undefined;
  /** Returns nil if spell is not found Secret: SecretWhenCooldownsRestricted. */
  function GetSpellCooldown(spellIdentifier: MaybeSecret<string | number>): MaybeSecret<WoW.SpellCooldownInfo> | undefined;
  /** Returns a duration object describing the active cooldown duration for a spell. */
  function GetSpellCooldownDuration(spellIdentifier: MaybeSecret<string | number>, ignoreGCD?: MaybeSecret<boolean>): LuaDurationObject | undefined;
  /** Returns nil if spell is not found */
  function GetSpellDescription(spellIdentifier: MaybeSecret<string | number>): string | undefined;
  /** Returns nil if spell is not found */
  function GetSpellDescriptionForItemLocation(spellIdentifier: MaybeSecret<string | number>, itemLocation: any): string | undefined;
  /** Depending on the spell, return a string that is either the use count or number of charges. If value is beyond the display count parameter, returns the replacementString (defaults to '*'). Secret: SecretWhenCooldownsRestricted. */
  function GetSpellDisplayCount(spellIdentifier: string | number, maxDisplayCount?: number, replacementString?: string): MaybeSecret<string>;
  /** Meant primarily for getting a spell id from a spell name or link; Returns nothing if spell does not exist */
  function GetSpellIDForSpellIdentifier(spellIdentifier: MaybeSecret<string | number>): number | undefined;
  /** Returns nil if spell is not found */
  function GetSpellInfo(spellIdentifier: MaybeSecret<string | number>): WoW.SpellInfo | undefined;
  /** Returns the level the spell is learned at; May return a different value if the player is currently Level Linked with another player */
  function GetSpellLevelLearned(spellIdentifier: MaybeSecret<string | number>): number;
  /** Returns nil if spell is not found */
  function GetSpellLink(spellIdentifier: MaybeSecret<string | number>, glyphID?: number): string | undefined;
  /** Returns a duration object describing the active loss of control cooldown duration for a spell. */
  function GetSpellLossOfControlCooldownDuration(spellIdentifier: MaybeSecret<string | number>): LuaDurationObject | undefined;
  /** Returns nil if spell is not found Secret: SecretWhenCooldownsRestricted. */
  function GetSpellLossOfControlCooldownInfo(spellIdentifier: MaybeSecret<string | number>): MaybeSecret<WoW.SpellLossOfControlInfo> | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetSpellMaxCumulativeAuraApplications(spellID: MaybeSecret<string | number>): MaybeSecret<number>;
  /** Returns nil if spell is not found */
  function GetSpellName(spellIdentifier: MaybeSecret<string | number>): string | undefined;
  /** Returns a table containing one or more SpellPowerCostInfos, one for each power type this spell costs; May return nil if spell is not found or has no resource costs */
  function GetSpellPowerCost(spellIdentifier: MaybeSecret<string | number>): WoW.SpellPowerCostInfo[] | undefined;
  function GetSpellQueueWindow(): number;
  /** Returns the rank of a spell that corresponds to an ability within a ranked SkillLine (ex: a crafting Recipe); Returns nil if spell is not found, or isn't part of a ranked SkillLine */
  function GetSpellSkillLineAbilityRank(spellIdentifier: MaybeSecret<string | number>): number | undefined;
  /** Returns nil if spell is not found */
  function GetSpellSubtext(spellIdentifier: MaybeSecret<string | number>): string | undefined;
  /** Returns nothing if spell is not found */
  function GetSpellTexture(spellIdentifier: MaybeSecret<string | number>): LuaMultiReturn<[number | undefined, number | undefined, number | undefined]>;
  /** Returns nil if spell is not associated with a trade skill */
  function GetSpellTradeSkillLink(spellIdentifier: MaybeSecret<string | number>): string | undefined;
  function GetTargetSpellID(): number;
  function GetVisibilityInfo(spellID: number, visibilityType: Enum.SpellAuraVisibilityType): LuaMultiReturn<[boolean | undefined, boolean | undefined, boolean | undefined]>;
  /** Returns true if the spell is a currently active toggled spell Secret: SecretWhenUnitAuraRestricted, SecretWhenUnitIdentityRestricted. */
  function IsActiveSpell(spellIdentifier: MaybeSecret<string | number>, targetUnit?: MaybeSecret<string>): MaybeSecret<boolean>;
  /** Returns true if the spell is the player's melee Auto Attack spell */
  function IsAutoAttackSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell is an auto repeat player spell */
  function IsAutoRepeatSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell comes from a Class Talent */
  function IsClassTalentSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  function IsConsumableSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell is currently being cast or is queued to be cast */
  function IsCurrentSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if an aura is considered an external defensive. */
  function IsExternalDefensive(spellID: number): boolean;
  /** Returns true if the spell is an 'empower' type spell that is cast by pressing and holding, with the on-release cast typically being affected by time held */
  function IsPressHoldReleaseSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if an aura is considered high priority and should be ordered ahead of other auras in the UI. */
  function IsPriorityAura(spellID: number): boolean;
  /** Returns true if the spell comes from a PvP Talent */
  function IsPvPTalentSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell is the player's ranged Auto Attack spell (ex: Shoot, Auto Shot, etc) */
  function IsRangedAutoAttackSpell(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if an aura only applies effects to the player, and no other units. */
  function IsSelfBuff(spellID: number): boolean;
  /** Returns true if the spell causes a crowd control effect when cast on a valid target. */
  function IsSpellCrowdControl(spellIdentifier: string | number): boolean;
  /** Returns true if data for the spell has already been loaded and cached this session */
  function IsSpellDataCached(spellIdentifier: string | number): boolean;
  function IsSpellDisabled(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell can be cast on hostile targets */
  function IsSpellHarmful(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell can be cast on the player or other friendly targets */
  function IsSpellHelpful(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the spell is considered important. For example a spell that's lethal if not interrupted would be considered important. */
  function IsSpellImportant(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns true if the current target is within range of the spell; False if out of range; Nil if range check was invalid */
  function IsSpellInRange(spellIdentifier: MaybeSecret<string | number>, targetUnit?: MaybeSecret<string>): boolean | undefined;
  function IsSpellPassive(spellIdentifier: MaybeSecret<string | number>): boolean;
  /** Returns whether the spell is currently castable; Typically based on things like learned status, required resources, etc */
  function IsSpellUsable(spellIdentifier: MaybeSecret<string | number>): LuaMultiReturn<[boolean, boolean]>;
  function PickupSpell(spellIdentifier: string | number): void;
  function PlaceTargetingSpellAtCursor(): void;
  /** Requests data for the spell be loaded; Listen for SPELL_DATA_LOAD_RESULT to be notified when load is finished */
  function RequestLoadSpellData(spellIdentifier: string | number): void;
  function SetSpellAutoCastEnabled(spellIdentifier: string | number, enabled: boolean): void;
  /** Returns true if the spell has a min and/or max range greater than 0 */
  function SpellHasRange(spellIdentifier: MaybeSecret<string | number>): boolean;
  function TargetSpellChecksItemCondition(): boolean;
  function TargetSpellIsEnchanting(): boolean;
  function TargetSpellJumpsUpgradeTrack(): boolean;
  function TargetSpellReplacesBonusTree(): boolean;
  /** Toggles whether spell's autoCast is enabled */
  function ToggleSpellAutoCast(spellIdentifier: string | number): void;
}
declare namespace C_SpellActivationOverlay {
  function IsSpellOverlayed(spellID: number): boolean;
}
declare namespace C_SpellBook {
  function AbortSpellIntro(spellID: number): void;
  function CastSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank, targetSelf?: boolean): void;
  /** Returns true if player knows any Disenchant spells */
  function ContainsAnyDisenchantSpell(): boolean;
  function FindBaseSpellByID(spellID: number): number | undefined;
  function FindFlyoutSlotBySpellID(spellID: number): number;
  /** If found, returns the first slot position of a SpellBookItem matching the specified spell and criteria */
  function FindSpellBookSlotForSpell(spellIdentifier: string | number, includeHidden?: boolean, includeFlyouts?: boolean, includeFutureSpells?: boolean, includeOffSpec?: boolean): LuaMultiReturn<[number | undefined, Enum.SpellBookSpellBank | undefined]>;
  function FindSpellOverrideByID(spellID: number): number | undefined;
  function GetClassSkillLineInfo(): WoW.SpellBookSkillLineInfo | undefined;
  /** Returns general, class, and active spec spells that are learned at the specified level */
  function GetCurrentLevelSpells(level: number): number[] | undefined;
  function GetNumSpellBookSkillLines(): number;
  function GetSkillLineIndexByID(skillLineID: number): number | undefined;
  /** Returns nothing if item doesn't exist or isn't a spell */
  function GetSpellBookItemAutoCast(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): LuaMultiReturn<[boolean | undefined, boolean | undefined]>;
  /** Returns number of times a SpellBookItem can be cast, typically based on availability of things like required reagent items; Always returns 0 if item is not found or is not a spell Secret: SecretWhenCooldownsRestricted. */
  function GetSpellBookItemCastCount(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): MaybeSecret<number>;
  /** Returns a duration object describing the active recharge time for a spellbook item. */
  function GetSpellBookItemChargeDuration(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): LuaDurationObject | undefined;
  /** Returns a table of info about the charges of a charge-accumulating SpellBookItem; May return nil if item is not found or is not charge-based Secret: SecretWhenCooldownsRestricted. */
  function GetSpellBookItemCharges(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): MaybeSecret<WoW.SpellChargeInfo> | undefined;
  /** Returns nil if item doesn't exist or if this kind of item doesn't display cooldowns (ex: future or offspec spells) Secret: SecretWhenCooldownsRestricted. */
  function GetSpellBookItemCooldown(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): MaybeSecret<WoW.SpellCooldownInfo> | undefined;
  /** Returns a duration object describing the active cooldown duration for a spellbook item. */
  function GetSpellBookItemCooldownDuration(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank, ignoreGCD?: boolean): LuaDurationObject | undefined;
  function GetSpellBookItemDescription(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): string | undefined;
  function GetSpellBookItemInfo(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): WoW.SpellBookItemInfo | undefined;
  /** Returns the level the spell is learned at; May return a different value if the player is currently Level Linked with another player; Returns 0 if item is not a Spell */
  function GetSpellBookItemLevelLearned(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): number;
  function GetSpellBookItemLink(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank, glyphID?: number): string | undefined;
  /** Returns a duration object describing the active loss of control cooldown duration for a spellbook item. */
  function GetSpellBookItemLossOfControlCooldownDuration(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): LuaDurationObject | undefined;
  /** Returns nil if item doesn't exist or if this kind of item doesn't display cooldowns (ex: future or offspec spells) Secret: SecretWhenCooldownsRestricted. */
  function GetSpellBookItemLossOfControlCooldownInfo(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): MaybeSecret<WoW.SpellLossOfControlInfo> | undefined;
  function GetSpellBookItemName(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): LuaMultiReturn<[string | undefined, string | undefined]>;
  /** Returns a table containing one or more SpellPowerCostInfos, one for each power type a SpellBookItem costs; May return nil if item is not found or has no resource costs */
  function GetSpellBookItemPowerCost(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): WoW.SpellPowerCostInfo[] | undefined;
  /** Get the index of the SkillLine this SpellBookItem is part of */
  function GetSpellBookItemSkillLineIndex(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): number | undefined;
  function GetSpellBookItemTexture(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): number | undefined;
  /** Returns nil if SpellBookItem is not associated with a trade skill */
  function GetSpellBookItemTradeSkillLink(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): string | undefined;
  function GetSpellBookItemType(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): LuaMultiReturn<[Enum.SpellBookItemType | undefined, number | undefined, number | undefined]>;
  function GetSpellBookSkillLineInfo(skillLineIndex: number): WoW.SpellBookSkillLineInfo | undefined;
  /** Returns nothing if player has no pet spells */
  function HasPetSpells(): LuaMultiReturn<[number | undefined, string | undefined]>;
  /** Returns true if the SpellBookItem is the player's melee Auto Attack spell */
  function IsAutoAttackSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookItem comes from a Class Talent */
  function IsClassTalentSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookItem comes from a PvP Talent */
  function IsPvPTalentSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookItem is the player's ranged Auto Attack spell (ex: Shoot, Auto Shot, etc) */
  function IsRangedAutoAttackSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookIem can be cast on hostile targets */
  function IsSpellBookItemHarmful(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookIem can be cast on the player or other friendly targets */
  function IsSpellBookItemHelpful(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the current target is within range of the SpellBookIem; False if out of range; Nil if range check was invalid */
  function IsSpellBookItemInRange(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank, targetUnit?: string): boolean | undefined;
  /** Returns true if the SpellBookItem is represented in a Flyout. */
  function IsSpellBookItemLooseFlyoutMember(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookItem is a lower rank of a known higher rank spell.  Returns false if there is only a single rank or it is the highest rank known. */
  function IsSpellBookItemLowRank(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookItem belongs to a non-active class specialization */
  function IsSpellBookItemOffSpec(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns true if the SpellBookItem is a passive spell; Will always return false if it is not a spell */
  function IsSpellBookItemPassive(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  /** Returns whether the SpellBookIem is currently castable; Typically based on things like learned status, required resources, etc */
  function IsSpellBookItemUsable(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): LuaMultiReturn<[boolean, boolean]>;
  /** Returns true if a spell should be found in the spellbook. This function can also return true for spells that aren't known, such as override spells granted by an aura linked to class talents */
  function IsSpellInSpellBook(spellID: number, spellBank?: Enum.SpellBookSpellBank, includeOverrides?: boolean): boolean;
  /** Returns true if a player knows a spell. This function can also return true for spells that aren't in the spellbook, such as temporarily-granted abilities */
  function IsSpellKnown(spellID: number, spellBank?: Enum.SpellBookSpellBank): boolean;
  /** Returns true if a spell is considered to be known or present in the spellbook */
  function IsSpellKnownOrInSpellBook(spellID: number, spellBank?: Enum.SpellBookSpellBank, includeOverrides?: boolean): boolean;
  function PickupSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): void;
  function SetBarSlotFromIntro(spellID: number, slotIndex: number): void;
  function SetSpellBookItemAutoCastEnabled(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank, enabled: boolean): void;
  /** Returns true if the SpellBookIem has a min and/or max range greater than 0; Will always return false if it is not a spell */
  function SpellBookItemHasRange(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): boolean;
  function ToggleSpellBookItemAutoCast(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): void;
}
declare namespace C_SpellDiminish {
  function GetAllSpellDiminishCategories(ruleset?: Enum.SpellDiminishRuleset): WoW.SpellDiminishCategoryInfo[];
  function GetSpellDiminishCategoryInfo(category: Enum.SpellDiminishCategory): WoW.SpellDiminishCategoryInfo | undefined;
  function IsSystemSupported(): boolean;
  /** Secret: SecretReturns. */
  function ShouldTrackSpellDiminishCategory(category: Enum.SpellDiminishCategory, ruleset: Enum.SpellDiminishRuleset): MaybeSecret<boolean>;
}
declare namespace C_SplashScreen {
  function AcknowledgeSplash(): void;
  function CanViewSplashScreen(): boolean;
  function RequestLatestSplashScreen(fromGameMenu: boolean): void;
  function SendSplashScreenActionLaunchedTelem(): void;
  function SendSplashScreenCloseTelem(): void;
}
declare namespace C_StableInfo {
  function BuyStableSlot(): void;
  function ClosePetStables(): void;
  function GetActivePetList(): WoW.PetInfo[];
  function GetAvailablePetSpecInfos(): WoW.PetSpecInfo[];
  function GetNextStableSlotCost(): number;
  function GetNumActivePets(): number;
  function GetNumStablePets(): number;
  function GetNumStableSlots(): number;
  function GetStablePetFoodTypes(index: number): string[];
  function GetStablePetInfo(index: number): WoW.PetInfo | undefined;
  function GetStabledPetList(): WoW.PetInfo[];
  function IsAtStableMaster(): boolean;
  function IsBonusPetSlotAvailable(): boolean;
  function IsPetFavorite(slot: number): boolean;
  function PickupStablePet(index: number): void;
  function SetPetFavorite(slot: number, isFavorite: boolean): void;
  function SetPetSlot(index: number, slot: number): void;
}
declare namespace C_StorePublic {
  function DoesGroupHavePurchaseableProducts(groupID: number): boolean;
  function EventStoreUISetShown(newShown: boolean, contextKey?: string): void;
  function IsEnabled(): boolean;
}
declare namespace C_StringUtil {
  /** Creates a numeric formatter that converts numbers to abbreviated strings, eg. 123456 -> '123k'. */
  function CreateAbbreviatedNumberFormatter(): AbbreviatedNumberFormatter;
  /** Creates a numeric formatter that converts numbers to strings with flexible rulesets. */
  function CreateNumericRuleFormatter(): NumericRuleFormatter;
  /** Creates a numeric formatter that converts numbers measuring durations in seconds to strings, eg. 93 -> '1m 33s'. */
  function CreateSecondsFormatter(): SecondsFormatter;
  /** Returns a string with ASCII control characters (except 
, , and 	) and invalid UTF-8 bytes replaced by decimal escape sequences (e.g. \127). */
  function EscapeDecimalNonPrintables(text: MaybeSecret<string>): string;
  /** Returns a string with Lua format string tokens ('%') escaped. */
  function EscapeLuaFormatString(text: MaybeSecret<string>): string;
  /** Returns a string with all Lua pattern characters escaped. */
  function EscapeLuaPatterns(text: MaybeSecret<string>): string;
  /** Returns a string with all quoted code sequences ('|' characters) escaped. */
  function EscapeQuotedCodes(text: MaybeSecret<string>): string;
  function FloorToNearestString(number: MaybeSecret<number>): string;
  /** Returns a string with all contiguous occurrences of ASCII space characters truncated. */
  function RemoveContiguousSpaces(text: MaybeSecret<string>, maxAllowedSpaces: number): string;
  function RoundToNearestString(number: MaybeSecret<number>): string;
  function StripHyperlinks(text: MaybeSecret<string>, maintainColor?: MaybeSecret<boolean>, maintainBrackets?: MaybeSecret<boolean>, stripNewlines?: MaybeSecret<boolean>, maintainAtlases?: MaybeSecret<boolean>, maintainTextures?: MaybeSecret<boolean>): string;
  function StripTextureMarkupForLooseFiles(text: MaybeSecret<string>): string;
  /** Formats the given number to a string as an integer (rounding down). If the integer is zero, returns an empty string. */
  function TruncateWhenZero(number: MaybeSecret<number>): string;
  /** Returns a string with 'prefix' and 'suffix' joined to 'infix' iif 'infix' is not an empty string. Else, an empty string is returned. */
  function WrapString(infix: MaybeSecret<string>, prefix?: MaybeSecret<string>, suffix?: MaybeSecret<string>): string;
}
declare namespace C_SummonInfo {
  function CancelSummon(): void;
  function ConfirmSummon(): void;
  function GetSummonConfirmAreaName(): string;
  function GetSummonConfirmSummoner(): string | undefined;
  function GetSummonConfirmTimeLeft(): number;
  function GetSummonReason(): number;
  function IsSummonSkippingStartExperience(): boolean;
}
declare namespace C_SuperTrack {
  function ClearAllSuperTracked(): void;
  function ClearSuperTrackedContent(): void;
  function ClearSuperTrackedMapPin(): void;
  function GetHighestPrioritySuperTrackingType(): Enum.SuperTrackingType | undefined;
  function GetSuperTrackedContent(): LuaMultiReturn<[Enum.ContentTrackingType | undefined, number | undefined]>;
  function GetSuperTrackedItemName(): LuaMultiReturn<[string | undefined, string | undefined]>;
  function GetSuperTrackedMapPin(): LuaMultiReturn<[Enum.SuperTrackingMapPinType | undefined, number | undefined]>;
  function GetSuperTrackedQuestID(): number | undefined;
  function GetSuperTrackedVignette(): string | undefined;
  function IsSuperTrackingAnything(): boolean;
  function IsSuperTrackingContent(): boolean;
  function IsSuperTrackingCorpse(): boolean;
  function IsSuperTrackingMapPin(): boolean;
  function IsSuperTrackingQuest(): boolean;
  function IsSuperTrackingUserWaypoint(): boolean;
  function SetSuperTrackedContent(trackableType: Enum.ContentTrackingType, trackableID: number): void;
  function SetSuperTrackedMapPin(type: Enum.SuperTrackingMapPinType, typeID: number): void;
  function SetSuperTrackedQuestID(questID: number): void;
  function SetSuperTrackedUserWaypoint(superTracked: boolean): void;
  function SetSuperTrackedVignette(vignetteGUID: string): void;
}
declare namespace C_SwingTimer {
  /** Used in conjunction with PlayerSwingRangeUpdate to inform the UI when the current target goes in or out of auto attack range. */
  function EnableRangeCheck(swingType: Enum.PlayerSwingType, enable: boolean): void;
  /** Whether the current target is within range of the player's auto attack for the given swing type. Auto attacks only ever apply to the current target, so no other unit can be queried. */
  function IsTargetWithinSwingRange(swingType: Enum.PlayerSwingType): boolean | undefined;
}
declare namespace C_System {
  function GetFrameStack(): ScriptRegion[];
}
declare namespace C_SystemVisibilityManager {
  function IsSystemVisible(system: Enum.UISystemType): boolean;
}
declare namespace C_TTSSettings {
  function GetChannelEnabled(channelInfo: WoW.ChatChannelInfo): boolean;
  function GetCharacterSettingsSaved(): boolean;
  function GetChatTypeEnabled(chatName: string): boolean;
  function GetSetting(setting: Enum.TtsBoolSetting): boolean;
  function GetSpeechRate(): number;
  function GetSpeechVolume(): number;
  function GetVoiceOptionID(voiceType: Enum.TtsVoiceType): number;
  function GetVoiceOptionName(voiceType: Enum.TtsVoiceType): string;
  function MarkCharacterSettingsSaved(): void;
  function SetChannelEnabled(channelInfo: WoW.ChatChannelInfo, newVal?: boolean): void;
  function SetChannelKeyEnabled(channelKey: string, newVal?: boolean): void;
  function SetChatTypeEnabled(chatName: string, newVal?: boolean): void;
  function SetDefaultSettings(): void;
  function SetSetting(setting: Enum.TtsBoolSetting, newVal?: boolean): void;
  function SetSpeechRate(newVal: number): void;
  function SetSpeechVolume(newVal: number): void;
  function SetVoiceOption(voiceType: Enum.TtsVoiceType, voiceID: number): void;
  function SetVoiceOptionName(voiceType: Enum.TtsVoiceType, voiceName: string): void;
  function ShouldOverrideMessage(language: number, messageText: string): boolean;
}
declare namespace C_TaskQuest {
  function DoesMapShowTaskQuestObjectives(uiMapID: number): boolean;
  function GetQuestInfoByQuestID(questID: number): LuaMultiReturn<[string | undefined, number | undefined, boolean | undefined, boolean | undefined]>;
  function GetQuestLocation(questID: number, uiMapID: number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetQuestProgressBarInfo(questID: number): number | undefined;
  function GetQuestTimeLeftMinutes(questID: number): number | undefined;
  function GetQuestTimeLeftSeconds(questID: number): number | undefined;
  function GetQuestUIWidgetSetByType(questID: number, type: Enum.MapIconUIWidgetSetType): number | undefined;
  function GetQuestZoneID(questID: number): number | undefined;
  function GetQuestsOnMap(uiMapID: number): WoW.QuestPOIMapInfo[] | undefined;
  function GetThreatQuests(): number[];
  function IsActive(questID: number): boolean;
  function RequestPreloadRewardData(questID: number): void;
}
declare namespace C_TaxiMap {
  /** Returns information on taxi nodes at the current flight master. */
  function GetAllTaxiNodes(uiMapID: number): WoW.TaxiNodeInfo[];
  /** Returns information on taxi nodes for a given map, without considering the current flight master. */
  function GetTaxiNodesForMap(uiMapID: number): WoW.MapTaxiNodeInfo[];
  function ShouldMapShowTaxiNodes(uiMapID: number): boolean;
}
declare namespace C_Texture {
  function ClearTitleIconTexture(texture: Texture): void;
  function GetAtlasElementID(atlas: string): number;
  function GetAtlasElements(): string[];
  function GetAtlasExists(atlas: string): boolean;
  function GetAtlasID(atlas: string): number;
  function GetAtlasInfo(atlas: string): WoW.AtlasInfo | undefined;
  function GetFilenameFromFileDataID(fileDataID: number): string;
  function GetTitleIconTexture(titleID: string, version: Enum.TitleIconVersion, callback: WoW.GetTitleIconTextureCallback, subIcon?: string): void;
  function IsTitleIconTextureReady(titleID: string, version: Enum.TitleIconVersion, subIcon?: string): boolean;
  function SetTitleIconTexture(texture: Texture, titleID: string, version: Enum.TitleIconVersion, subIcon?: string): void;
  function SetURLTexture(texture: Texture, url: string): void;
}
declare namespace C_Timer {
  function After(seconds: number, callback: WoW.TimerCallback): void;
  function NewTicker(seconds: number, callback: WoW.TickerCallback, iterations?: number): WoW.TickerCallback;
  /** Creates a new timed signal map that invokes the supplied callback with each key as it becomes due. */
  function NewTimedSignalMap(callback: WoW.TimedSignalMapCallback): TimedSignalMap;
  function NewTimer(seconds: number, callback: WoW.TickerCallback): WoW.TickerCallback;
}
declare namespace C_TimerunningUI {
  function GetActiveTimerunningSeasonID(): number;
}
declare namespace C_TooltipComparison {
  function CompareItem(comparisonItem: any, tooltip: any, anchorFrame?: Frame): void;
  function GetItemComparisonDelta(comparisonItem: any, equippedItem: any, pairedItem?: any, addPairedStats?: boolean): string[] | undefined;
  function GetItemComparisonInfo(comparisonItem: any): WoW.TooltipItemComparisonInfo | undefined;
}
declare namespace C_TooltipInfo {
  function GetAchievementByID(achievementID: number): any | undefined;
  function GetAction(actionID: number): any | undefined;
  function GetArtifactItem(): any | undefined;
  function GetArtifactPowerByID(powerID: number): any | undefined;
  function GetAzeriteEssence(essenceID: number, rank?: number): any | undefined;
  function GetAzeriteEssenceSlot(slot: Enum.AzeriteEssenceSlot): any | undefined;
  function GetAzeritePower(itemID: number, itemLevel: number, powerID: number, owningItemLink?: string): any | undefined;
  function GetBackpackToken(index: number): any | undefined;
  function GetBagItem(bagIndex: Enum.BagIndex, slotIndex: number): any | undefined;
  function GetBagItemChild(bagIndex: Enum.BagIndex, slotIndex: number, equipSlotIndex: number): any | undefined;
  function GetBuybackItem(index: number): any | undefined;
  function GetCompanionPet(petGUID: string): any | undefined;
  function GetConduit(conduitID: number, conduitRank: number): any | undefined;
  function GetCurrencyByID(currencyID: number, amount?: number): any | undefined;
  function GetCurrencyToken(tokenIndex: number): any | undefined;
  function GetEnhancedConduit(conduitID: number, rank: number): any | undefined;
  function GetEquipmentSet(setID: number): any | undefined;
  function GetExistingSocketGem(index: number, toDestroy?: boolean): any | undefined;
  function GetGuildBankItem(tab: number, slot: number): any | undefined;
  function GetHeirloomByItemID(itemID: number): any | undefined;
  function GetHyperlink(hyperlink: string, optionalArg1?: number, optionalArg2?: number, hideVendorPrice?: boolean): any | undefined;
  function GetInboxItem(messageIndex: number, attachmentIndex?: number): any | undefined;
  function GetInstanceLockEncountersComplete(index: number): any | undefined;
  function GetInventoryItem(unit: string, slot: number, hideUselessStats?: boolean): any | undefined;
  function GetInventoryItemByID(itemID: number): any | undefined;
  function GetItemByGUID(guid: string): any | undefined;
  function GetItemByID(itemID: number, quality?: number, itemContext?: number, treasureContextLevel?: number): any | undefined;
  function GetItemByItemModifiedAppearanceID(itemModifiedAppearanceID: number): any | undefined;
  function GetItemInteractionItem(): any | undefined;
  function GetItemKey(itemID: number, itemLevel: number, itemSuffix: number, requiredLevel?: number): any | undefined;
  function GetLFGDungeonReward(dungeonID: number, lootIndex: number): any | undefined;
  function GetLFGDungeonShortageReward(dungeonID: number, shortageSeverity: number, lootIndex: number): any | undefined;
  function GetLootCurrency(slot: number): any | undefined;
  function GetLootItem(slot: number): any | undefined;
  function GetLootRollItem(id: number): any | undefined;
  function GetMerchantCostItem(slot: number, costIndex: number): any | undefined;
  function GetMerchantItem(slot: number): any | undefined;
  function GetMinimapMouseover(): any | undefined;
  function GetMountBySpellID(spellID: MaybeSecret<string | number>, checkIndoors?: boolean): any | undefined;
  function GetOutfit(outfitID: number): any | undefined;
  function GetOwnedItemByID(itemID: number): any | undefined;
  function GetPetAction(slot: number): any | undefined;
  function GetPossession(slot: number): any | undefined;
  function GetPvpBrawl(isSpecial?: boolean): any | undefined;
  function GetPvpTalent(talentID: number, isInspect?: boolean, groupIndex?: number, talentIndex?: number): any | undefined;
  function GetQuestCurrency(type: string, currencyIndex: number): any | undefined;
  function GetQuestItem(type: string, itemIndex: number, allowCollectionText?: boolean): any | undefined;
  function GetQuestLogCurrency(type: string, currencyIndex: number, questID?: number): any | undefined;
  function GetQuestLogItem(type: string, itemIndex: number, questID?: number, allowCollectionText?: boolean): any | undefined;
  function GetQuestLogSpecialItem(questIndex: number): any | undefined;
  function GetQuestPartyProgress(questID: number, omitTitle?: boolean, ignoreActivePlayer?: boolean): any | undefined;
  function GetRecipeRankInfo(recipeID: number, rank: number): any | undefined;
  function GetRecipeReagentItem(recipeSpellID: number, dataSlotIndex: number): any | undefined;
  function GetRecipeResultItem(recipeID: number, reagentInfos?: WoW.CraftingReagentInfo[], recraftItemGUID?: string, recipeLevel?: number, overrideQualityID?: number): any | undefined;
  function GetRecipeResultItemForOrder(recipeID: number, reagentInfos?: WoW.CraftingReagentInfo[], orderID?: number, recipeLevel?: number, overrideQualityID?: number): any | undefined;
  function GetRuneforgeResultItem(itemGUID: string, itemLevel: number, powerID?: number, modifiers?: number[]): any | undefined;
  function GetSendMailItem(attachmentIndex?: number): any | undefined;
  function GetShapeshift(slot: number): any | undefined;
  function GetSlottedKeystone(): any | undefined;
  function GetSocketGem(index: number): any | undefined;
  function GetSocketedItem(): any | undefined;
  function GetSocketedRelic(slotIndex: number): any | undefined;
  function GetSpellBookItem(spellBookItemSlotIndex: number, spellBookItemSpellBank: Enum.SpellBookSpellBank): any | undefined;
  function GetSpellByID(spellID: MaybeSecret<string | number>, isPet?: boolean, showSubtext?: boolean, dontOverride?: boolean, difficultyID?: number, isLink?: boolean): any | undefined;
  function GetTalent(talentID: number, isInspect?: boolean, groupIndex?: number): any | undefined;
  function GetTotem(slot: number): any | undefined;
  function GetToyByItemID(itemID: number): any | undefined;
  function GetTradePlayerItem(slot: number): any | undefined;
  function GetTradeTargetItem(slot: number): any | undefined;
  function GetTrainerService(serviceIndex: number): any | undefined;
  function GetTraitEntry(entryID: number, rank?: number): any | undefined;
  function GetUnit(unit: string, hideStatus?: boolean): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitAura(unitToken: string, index: number, filter?: any): any | undefined;
  /** Obtains aura info like other functions with the caveat that the filters will always at least include the typically mutually exclusive HELPFUL|HARMFUL regardless of what the argument value is set to Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitAuraByAuraInstanceID(unitToken: string, auraInstanceID: number, filter?: any): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitBuff(unitToken: string, index: number, filter?: any): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitBuffByAuraInstanceID(unitToken: string, auraInstanceID: number, filter?: any): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitDebuff(unitToken: string, index: number, filter?: any): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitDebuffByAuraInstanceID(unitToken: string, auraInstanceID: number, filter?: any): any | undefined;
  function GetUpgradeItem(): any | undefined;
  function GetWeeklyReward(itemDBID: any): any | undefined;
  function GetWorldCursor(): any | undefined;
  function GetWorldLootObject(unitTokenString: string): any | undefined;
}
declare namespace C_ToyBoxInfo {
  function ClearFanfare(itemID: number): void;
  function HasAnyToy(): boolean;
  function IsToySourceValid(source: number): boolean;
  function IsUsingDefaultFilters(): boolean;
  function NeedsFanfare(itemID: number): boolean;
  function SetDefaultFilters(): void;
}
declare namespace C_TradeInfo {
  /** Adds any cursor-held money to the current trade offer. */
  function AddTradeMoney(): void;
  function PickupTradeMoney(amount: number): void;
  /** Sets the amount of money in the current trade offer. */
  function SetTradeMoney(amount: number): void;
  function ShouldShowTradeOfferWarning(): boolean;
}
declare namespace C_TradeSkillUI {
  function CanStoreEnchantInItem(itemGUID: string): boolean;
  function CanTradeSkillShowCraftingUI(tradeSkillSpellID: number): boolean;
  function CancelProfessionRespec(): void;
  function CheckRespecNPC(): boolean;
  function CloseTradeSkill(): void;
  function ConfirmProfessionRespec(): void;
  function CraftEnchant(recipeSpellID: number, numCasts?: number, craftingReagents?: WoW.CraftingReagentInfo[], itemTarget?: any, applyConcentration?: boolean): void;
  function CraftRecipe(recipeSpellID: number, numCasts?: number, craftingReagents?: WoW.CraftingReagentInfo[], recipeLevel?: number, orderID?: number, applyConcentration?: boolean): void;
  function CraftSalvage(recipeSpellID: number, numCasts: number | undefined, itemTarget: any, craftingReagents?: WoW.CraftingReagentInfo[], applyConcentration?: boolean): void;
  function DoesRecraftingRecipeAcceptItem(itemLocation: any, recipeID: number): boolean;
  function GetAllProfessionTradeSkillLines(): number[];
  function GetBaseProfessionInfo(): WoW.ProfessionInfo;
  function GetChildProfessionInfo(): WoW.ProfessionInfo;
  function GetChildProfessionInfos(): WoW.ProfessionInfo[];
  function GetConcentrationCurrencyID(skillLineID: number): number;
  function GetCraftableCount(recipeSpellID: number, recipeLevel?: number): number;
  function GetCraftingOperationInfo(recipeID: number, craftingReagents: WoW.CraftingReagentInfo[], allocationItemGUID: string | undefined, applyConcentration: boolean): WoW.CraftingOperationInfo | undefined;
  function GetCraftingOperationInfoForOrder(recipeID: number, craftingReagents: WoW.CraftingReagentInfo[], orderID: number, applyConcentration: boolean): WoW.CraftingOperationInfo | undefined;
  function GetCraftingReagentBonusText(recipeSpellID: number, craftingReagentIndex: number, craftingReagents: WoW.CraftingReagentInfo[], allocationItemGUID?: string): string[];
  function GetCraftingTargetItems(itemIDs: number[]): WoW.CraftingTargetItem[];
  function GetDependentReagents(reagent: WoW.CraftingReagent): WoW.CraftingReagent[];
  function GetEnchantItems(recipeID: number, craftingReagents?: WoW.CraftingReagentInfo[]): string[];
  function GetFactionSpecificOutputItem(recipeSpellID: number): number | undefined;
  function GetGatheringOperationInfo(recipeID: number): WoW.GatheringOperationInfo | undefined;
  function GetHideUnownedFlags(recipeID: number): LuaMultiReturn<[boolean, boolean]>;
  function GetItemCraftedQualityByItemInfo(itemInfo: string | number): number | undefined;
  function GetItemCraftedQualityInfo(itemInfo: string | number): WoW.CraftingQualityInfo | undefined;
  function GetItemReagentQualityByItemInfo(itemInfo: string | number): number | undefined;
  function GetItemReagentQualityInfo(itemInfo: string | number): WoW.CraftingQualityInfo | undefined;
  function GetItemSlotModifications(itemGUID: string): WoW.CraftingItemSlotModification[];
  function GetItemSlotModificationsForOrder(orderID: number): WoW.CraftingItemSlotModification[];
  function GetOriginalCraftRecipeID(itemGUID: string): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetProfessionByInventorySlot(slot: number): Enum.Profession | undefined;
  function GetProfessionChildSkillLineID(): number;
  function GetProfessionForCursorItem(): Enum.Profession | undefined;
  function GetProfessionInfoByRecipeID(recipeID: number): WoW.ProfessionInfo;
  function GetProfessionInfoBySkillLineID(skillLineID: number): WoW.ProfessionInfo;
  function GetProfessionInventorySlots(): any[];
  function GetProfessionNameForSkillLineAbility(skillLineAbilityID: number): string;
  function GetProfessionSkillLineID(profession: Enum.Profession): number;
  function GetProfessionSlots(profession: Enum.Profession): number[];
  function GetProfessionSpells(professionID: number, skillLineID?: number): number[];
  function GetQualitiesForRecipe(recipeID: number): number[] | undefined;
  function GetReagentDifficultyText(craftingReagentIndex: number, craftingReagents: WoW.CraftingReagentInfo[]): string;
  function GetReagentSlotStatus(mcrSlotID: number, recipeSpellID: number, skillLineAbilityID: number): LuaMultiReturn<[boolean, string]>;
  function GetRecipeDescription(recipeID: number, craftingReagents: WoW.CraftingReagentInfo[], allocationItemGUID?: string): string;
  function GetRecipeInfo(recipeSpellID: number, recipeLevel?: number): WoW.TradeSkillRecipeInfo | undefined;
  function GetRecipeInfoForSkillLineAbility(skillLineAbilityID: number, recipeLevel?: number): WoW.TradeSkillRecipeInfo | undefined;
  function GetRecipeItemQualityInfo(recipeID: number, quality: number): WoW.CraftingQualityInfo | undefined;
  function GetRecipeOutputItemData(recipeSpellID: number, reagents?: WoW.CraftingReagentInfo[], allocationItemGUID?: string, overrideQualityID?: number, recraftOrderID?: number): WoW.CraftingRecipeOutputInfo;
  function GetRecipeQualityItemIDs(recipeSpellID: number): number[] | undefined;
  function GetRecipeQualityReagentLink(recipeID: number, dataSlotIndex: number, qualityIndex: number): string;
  function GetRecipeRequirements(recipeID: number): WoW.CraftingRecipeRequirement[];
  function GetRecipeSchematic(recipeSpellID: number, isRecraft: boolean, recipeLevel?: number): WoW.CraftingRecipeSchematic;
  function GetRecipesTracked(isRecraft: boolean): number[];
  function GetRecraftItems(recipeID?: number): string[];
  function GetRecraftRemovalWarnings(itemGUID: string, replacedReagents: WoW.CraftingReagent[]): string[];
  function GetRemainingRecasts(): number;
  function GetSalvagableItemIDs(recipeID: number): number[];
  function GetShowLearned(): boolean;
  function GetShowUnlearned(): boolean;
  function GetSkillLineForGear(itemInfo: string | number): number | undefined;
  function GetSourceTypeFilter(): number;
  function GetTradeSkillDisplayName(skillLineID: number): string;
  function HasFavoriteOrderRecipes(): boolean;
  function HasNoReagentCost(recipeID: number): boolean;
  function IsEnchantTargetValid(recipeID: number, itemGUID: string, craftingReagents?: WoW.CraftingReagentInfo[]): boolean;
  function IsGuildTradeSkillsEnabled(): boolean;
  function IsNPCCrafting(): boolean;
  function IsNearProfessionSpellFocus(profession: Enum.Profession): boolean;
  function IsOriginalCraftRecipeLearned(itemGUID: string): boolean;
  function IsRecipeFirstCraft(recipeID: number): boolean;
  function IsRecipeInBaseSkillLine(recipeID: number): boolean;
  function IsRecipeInSkillLine(recipeID: number, skillLineID: number): boolean;
  function IsRecipeProfessionLearned(recipeID: number): boolean;
  function IsRecipeTracked(recipeID: number, isRecraft: boolean): boolean;
  function IsRecraftItemEquipped(recraftItemGUID: string): boolean;
  function IsRecraftReagentValid(itemGUID: string, reagent: WoW.CraftingReagent): boolean;
  function IsRuneforging(): boolean;
  function OpenRecipe(recipeID: number): void;
  function OpenTradeSkill(skillLineID: number): boolean;
  function RecraftLimitCategoryValid(reagent: WoW.CraftingReagent): boolean;
  function RecraftRecipe(itemGUID: string, craftingReagents?: WoW.CraftingReagentInfo[], removedModifications?: WoW.CraftingItemSlotModification[], applyConcentration?: boolean): boolean;
  function RecraftRecipeForOrder(orderID: number, itemGUID: string, craftingReagents?: WoW.CraftingReagentInfo[], removedModifications?: WoW.CraftingItemSlotModification[], applyConcentration?: boolean): boolean;
  function SetOnlyShowAvailableForOrders(flag: boolean): void;
  function SetProfessionChildSkillLineID(skillLineID: number): void;
  function SetRecipeTracked(recipeID: number, tracked: boolean, isRecraft: boolean): void;
  function SetShowLearned(flag: boolean): void;
  function SetShowUnlearned(flag: boolean): void;
  function SetSourceTypeFilter(sourceTypeFilter: number): void;
}
declare namespace C_Trainer {
  function GetCategorizeTrainerUI(): boolean;
  function GetTrainerType(): Enum.TrainerType;
  function SetCategorizeTrainerUI(value: boolean): void;
}
declare namespace C_Traits {
  /** Returns whether the player can make changes to the specified talent config. */
  function CanEditConfig(configID: number): LuaMultiReturn<[boolean, string]>;
  function CanPurchaseRank(configID: number, nodeID: number, nodeEntryID: number): boolean;
  function CanRefundRank(configID: number, nodeID: number): boolean;
  function CascadeRepurchaseRanks(configID: number, nodeID: number, entryID?: number): boolean;
  function ClearCascadeRepurchaseHistory(configID: number): void;
  function CloseTraitSystemInteraction(): void;
  function CommitConfig(configID: number): boolean;
  function ConfigHasStagedChanges(configID: number): boolean;
  function GenerateImportString(configID: number): string;
  function GenerateInspectImportString(target: string): string;
  function GetConditionInfo(configID: number, condID: number): WoW.TraitCondInfo | undefined;
  function GetConfigIDBySystemID(systemID: number): number | undefined;
  function GetConfigIDByTreeID(treeID: number): number | undefined;
  function GetConfigInfo(configID: number): WoW.TraitConfigInfo | undefined;
  function GetConfigVariationID(systemID: number): number | undefined;
  function GetConfigsByType(configType: Enum.TraitConfigType): number[];
  function GetDefinitionInfo(definitionID: number): WoW.TraitDefinitionInfo | undefined;
  function GetEntryInfo(configID: number, entryID: number): WoW.TraitEntryInfo | undefined;
  function GetGroupCurrencyInfo(configID: number, groupIDs: number[]): WoW.GroupCurrencyInfo[];
  function GetGroupDisplayInfoByTreeID(treeID: number): WoW.TraitGroupDisplayInfo[];
  function GetIncreasedTraitData(nodeID: number, entryID: number): WoW.IncreasedTraitData[] | undefined;
  function GetLoadoutSerializationVersion(): number;
  function GetMaxAvailableTraitCurrency(traitCurrencyID: number, limitBySourcedMax: boolean): number;
  function GetNodeCost(configID: number, nodeID: number): WoW.TraitCurrencyCost[];
  function GetNodeInfo(configID: number, nodeID: number): WoW.TraitNodeInfo | undefined;
  /** Returns IDs of Trait Nodes with pending changes, grouped by the type of change; Returns nothing if there are no pending changes */
  function GetStagedChanges(configID: number): LuaMultiReturn<[number[] | undefined, number[] | undefined, number[] | undefined]>;
  function GetStagedChangesCost(configID: number): WoW.TraitCurrencyCost[];
  function GetSubTreeInfo(configID: number, subTreeID: number): WoW.TraitSubTreeInfo | undefined;
  function GetSystemIDByTreeID(treeID: number): number | undefined;
  function GetTraitCurrencyForAchievement(traitCurrencyID: number, achievementID: number): number;
  function GetTraitCurrencyInfo(traitCurrencyID: number): LuaMultiReturn<[number, number, number | undefined, number | undefined]>;
  function GetTraitDescription(entryID: number, rank: number): string | undefined;
  function GetTraitSystemFlags(configID: number): number | undefined;
  function GetTraitSystemWidgetSetID(configID: number): number | undefined;
  function GetTreeCurrencyInfo(configID: number, treeID: number, excludeStagedChanges: boolean): WoW.TreeCurrencyInfo[];
  function GetTreeHash(treeID: number): number[];
  function GetTreeInfo(configID: number, treeID: number): WoW.TraitTreeInfo | undefined;
  /** Returns a list of nodeIDs, sorted ascending, for a given treeID. Contains nodes for all class specializations. */
  function GetTreeNodes(treeID: number): number[] | undefined;
  function HasValidInspectData(): boolean;
  function IsReadyForCommit(): boolean;
  function PurchaseAllRanks(configID: number, nodeID: number, ignoreCost: boolean): boolean;
  function PurchaseRank(configID: number, nodeID: number): boolean;
  function RefundAllRanks(configID: number, nodeID: number): boolean;
  function RefundRank(configID: number, nodeID: number, clearEdges?: boolean): boolean;
  function ResetTree(configID: number, treeID: number): boolean;
  function ResetTreeByCurrency(configID: number, treeID: number, traitCurrencyID: number): boolean;
  function RollbackConfig(configID: number): boolean;
  function SetSelection(configID: number, nodeID: number, nodeEntryID?: number, clearEdges?: boolean): boolean;
  function StageConfig(configID: number): boolean;
  function TalentTestUnlearnSpells(): void;
  function TryPurchaseAllRanks(configID: number, nodeID: number): boolean;
  function TryPurchaseToNode(configID: number, nodeID: number): boolean;
  function TryRefundToNode(configID: number, nodeID: number, entryID: number): boolean;
}
declare namespace C_Transmog {
  function CanHaveSecondaryAppearanceForSlotID(slotID: number): boolean;
  function ExtractTransmogIDList(input: string): number[];
  function GetAllSetAppearancesByID(setID: number): WoW.TransmogSetItemInfo[] | undefined;
  function GetItemIDForSource(itemModifiedAppearanceID: number): number | undefined;
  function GetSlotForInventoryType(inventoryType: number): number | undefined;
  function GetSlotVisualInfo(transmogLocation: any): WoW.TransmogSlotVisualInfo | undefined;
  function IsAtTransmogNPC(): boolean;
}
declare namespace C_TransmogCollection {
  function AccountCanCollectSource(sourceID: number): LuaMultiReturn<[boolean, boolean]>;
  function AreAllCollectionTypeFiltersChecked(): boolean;
  function AreAllSourceTypeFiltersChecked(): boolean;
  function CanAppearanceHaveIllusion(appearanceID: number): boolean;
  function ClearNewAppearance(visualID: number): void;
  function ClearSearch(searchType: Enum.TransmogSearchType): boolean;
  function DeleteCustomSet(customSetID: number): void;
  function EndSearch(): void;
  function GetAllAppearanceSources(itemAppearanceID: number): number[];
  function GetAllFactionsShown(): boolean;
  function GetAllRacesShown(): boolean;
  function GetAppearanceCameraID(itemAppearanceID: number, variation?: Enum.TransmogCameraVariation): number;
  function GetAppearanceCameraIDBySource(itemModifiedAppearanceID: number, variation?: Enum.TransmogCameraVariation): number;
  function GetAppearanceInfoBySource(itemModifiedAppearanceID: number): WoW.TransmogAppearanceInfoBySourceData | undefined;
  function GetAppearanceSourceDrops(itemModifiedAppearanceID: number): WoW.TransmogAppearanceJournalEncounterInfo[] | undefined;
  function GetAppearanceSourceInfo(itemModifiedAppearanceID: number): WoW.TransmogAppearanceSourceInfoData | undefined;
  function GetAppearanceSources(appearanceID: number, categoryType?: Enum.TransmogCollectionType, transmogLocation?: any): WoW.AppearanceSourceInfo[] | undefined;
  function GetArtifactAppearanceStrings(appearanceID: number): LuaMultiReturn<[string | undefined, string | undefined]>;
  function GetCategoryAppearances(category: Enum.TransmogCollectionType, transmogLocation?: any, option?: Enum.TransmogOutfitSlotOption): WoW.TransmogCategoryAppearanceInfo[] | undefined;
  function GetCategoryCollectedCount(category: Enum.TransmogCollectionType): number;
  function GetCategoryForItem(itemModifiedAppearanceID: number): Enum.TransmogCollectionType | undefined;
  function GetCategoryInfo(category: Enum.TransmogCollectionType): LuaMultiReturn<[string | undefined, boolean | undefined, boolean | undefined, boolean | undefined, boolean | undefined, boolean | undefined]>;
  function GetCategoryTotal(category: Enum.TransmogCollectionType): number;
  function GetClassFilter(): number;
  function GetCollectedShown(): boolean;
  function GetCustomSetHyperlinkFromItemTransmogInfoList(itemTransmogInfoList: any[]): string | undefined;
  function GetCustomSetInfo(customSetID: number): LuaMultiReturn<[string | undefined, number | undefined]>;
  function GetCustomSetItemTransmogInfoList(customSetID: number): any[] | undefined;
  function GetCustomSets(): number[];
  function GetFallbackWeaponAppearance(): number | undefined;
  function GetFilteredCategoryCollectedCount(category: Enum.TransmogCollectionType): number;
  function GetFilteredCategoryTotal(category: Enum.TransmogCollectionType): number;
  function GetIllusionInfo(illusionID: number): WoW.TransmogIllusionInfo | undefined;
  function GetIllusionStrings(illusionID: number): LuaMultiReturn<[string | undefined, string | undefined, string | undefined]>;
  function GetIllusions(category?: Enum.TransmogCollectionType): WoW.TransmogIllusionInfo[];
  function GetInspectItemTransmogInfoList(): any[] | undefined;
  function GetIsAppearanceFavorite(itemAppearanceID: number): boolean;
  function GetItemInfo(itemInfo: string | number): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetItemTransmogInfoListFromCustomSetHyperlink(hyperlink: string): any[] | undefined;
  function GetLatestAppearance(): LuaMultiReturn<[number | undefined, Enum.TransmogCollectionType | undefined]>;
  function GetNumMaxCustomSets(): number;
  function GetNumTransmogSources(): number;
  function GetPairedArtifactAppearance(itemModifiedAppearanceID: number): number | undefined;
  function GetSourceIcon(itemModifiedAppearanceID: number): number | undefined;
  function GetSourceInfo(sourceID: number): WoW.AppearanceSourceInfo | undefined;
  function GetSourceItemID(itemModifiedAppearanceID: number): number | undefined;
  function GetSourceRequiredHoliday(itemModifiedAppearanceID: number): string | undefined;
  function GetUncollectedShown(): boolean;
  function GetValidAppearanceSourcesForClass(appearanceID: number, classID: number, categoryType?: Enum.TransmogCollectionType, transmogLocation?: any): WoW.AppearanceSourceInfo[] | undefined;
  function HasAnyAppearance(): boolean;
  function HasFavorites(): boolean;
  function IsAppearanceHiddenVisual(appearanceID: number): boolean;
  function IsCategoryValidForItem(category: Enum.TransmogCollectionType, itemInfo: string | number): boolean;
  function IsNewAppearance(visualID: number): boolean;
  function IsSearchDBLoading(): boolean;
  function IsSearchInProgress(searchType: Enum.TransmogSearchType): boolean;
  function IsSourceTypeFilterChecked(index: number): boolean;
  function IsSpellItemEnchantmentHiddenVisual(spellItemEnchantmentID: number): boolean;
  function IsUsingDefaultFilters(): boolean;
  function IsValidCustomSetName(name: string): boolean;
  function IsValidTransmogSource(source: Enum.TransmogSource): boolean;
  function ModifyCustomSet(customSetID: number, itemTransmogInfoList: any[]): void;
  function NewCustomSet(name: string, icon: number, itemTransmogInfoList: any[]): number | undefined;
  function PlayerCanCollectSource(sourceID: number): LuaMultiReturn<[boolean, boolean]>;
  function PlayerHasTransmog(itemID: number, itemAppearanceModID?: number): boolean;
  function PlayerHasTransmogByItemInfo(itemInfo: string | number): boolean;
  function PlayerHasTransmogItemModifiedAppearance(itemModifiedAppearanceID: number): boolean;
  function PlayerKnowsSource(sourceID: number): boolean;
  function RenameCustomSet(customSetID: number, name: string): void;
  function SearchProgress(searchType: Enum.TransmogSearchType): number;
  function SearchSize(searchType: Enum.TransmogSearchType): number;
  function SetAllCollectionTypeFilters(checked: boolean): void;
  function SetAllFactionsShown(shown: boolean): void;
  function SetAllRacesShown(shown: boolean): void;
  function SetAllSourceTypeFilters(checked: boolean): void;
  function SetClassFilter(classID: number): void;
  function SetCollectedShown(shown: boolean): void;
  function SetDefaultFilters(): void;
  function SetIsAppearanceFavorite(itemAppearanceID: number, isFavorite: boolean): void;
  function SetSearch(searchType: Enum.TransmogSearchType, searchText: string): boolean;
  function SetSearchAndFilterCategory(category: Enum.TransmogCollectionType): void;
  function SetSourceTypeFilter(index: number, checked: boolean): void;
  function SetUncollectedShown(shown: boolean): void;
  function UpdateUsableAppearances(): void;
}
declare namespace C_TransmogOutfitInfo {
  function AddNewOutfit(name: string, icon: number): void;
  function CanPlayerTransmogSlot(slot: Enum.TransmogOutfitSlot): boolean;
  function ChangeDisplayedOutfit(outfitID: number, trigger: Enum.TransmogSituationTrigger, toggleLock: boolean, allowRemoveOutfit: boolean): void;
  function ChangeToOutfit(playerFacingOutfitIndex: number, allowRemoveOutfit: boolean): void;
  function ChangeViewedOutfit(outfitID: number): void;
  function ClearAllPendingSituations(): void;
  function ClearAllPendingTransmogs(): void;
  function ClearDisplayedOutfit(trigger: Enum.TransmogSituationTrigger, toggleLock: boolean): void;
  function ClearOutfit(): void;
  function CommitAndApplyAllPending(useAvailableDiscount: boolean): void;
  function CommitOutfitInfo(outfitID: number, name: string, icon: number): void;
  function CommitPendingSituations(): void;
  function GetActiveOutfitID(): number;
  function GetAllSlotLocationInfo(): LuaMultiReturn<[WoW.TransmogOutfitSlotInfo[] | undefined, WoW.TransmogOutfitSlotInfo[] | undefined]>;
  function GetAllTransmogOutfitOptionSheatheCategoryInfo(imaID: number): WoW.TransmogOutfitOptionSheatheCategoryInfo[] | undefined;
  function GetCollectionInfoForSlotAndOption(slot: Enum.TransmogOutfitSlot, option: Enum.TransmogOutfitSlotOption, collectionType: Enum.TransmogCollectionType): WoW.TransmogOutfitCollectionInfo | undefined;
  function GetCurrentlyViewedOutfitID(): number;
  function GetEquippedSlotOptionFromTransmogSlot(slot: Enum.TransmogOutfitSlot): Enum.TransmogOutfitSlotOption | undefined;
  function GetIllusionDefaultIMAIDForCollectionType(collectionType: Enum.TransmogCollectionType): number | undefined;
  function GetItemModifiedAppearanceEffectiveCategory(imaID: number): Enum.TransmogCollectionType;
  function GetLinkedSlotInfo(slot: Enum.TransmogOutfitSlot): WoW.TransmogOutfitLinkedSlotInfo | undefined;
  function GetMaxNumberOfTotalOutfitsForSource(source: Enum.TransmogOutfitEntrySource): number;
  function GetMaxNumberOfUsableOutfits(): number;
  function GetNextOutfitCost(): number;
  function GetNumberOfOutfitsUnlockedForSource(source: Enum.TransmogOutfitEntrySource): number;
  function GetOptionsForSlot(slot: Enum.TransmogOutfitSlot): LuaMultiReturn<[WoW.TransmogOutfitOptionInfo[] | undefined, WoW.TransmogOutfitOptionInfo[] | undefined]>;
  function GetOutfitInfo(outfitID: number): WoW.TransmogOutfitEntryInfo | undefined;
  function GetOutfitInfoByName(name: string): WoW.TransmogOutfitEntryInfo | undefined;
  function GetOutfitInfoByPlayerFacingIndex(playerFacingOutfitIndex: number): WoW.TransmogOutfitEntryInfo | undefined;
  function GetOutfitSituation(option: WoW.TransmogSituationOption): boolean;
  function GetOutfitSituationsEnabled(): boolean;
  function GetOutfitsInfo(): WoW.TransmogOutfitEntryInfo[] | undefined;
  function GetPendingTransmogCost(): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetSecondarySlotState(slot: Enum.TransmogOutfitSlot, option: Enum.TransmogOutfitSlotOption): boolean;
  function GetSetSourcesForSlot(transmogSetID: number, slot: Enum.TransmogOutfitSlot): WoW.AppearanceSourceInfo[] | undefined;
  function GetSlotGroupInfo(): WoW.TransmogOutfitSlotGroup[] | undefined;
  function GetSourceIDsForSlot(transmogSetID: number, slot: Enum.TransmogOutfitSlot): number[] | undefined;
  function GetTransmogOutfitSlotForInventoryType(inventoryType: number): Enum.TransmogOutfitSlot | undefined;
  function GetTransmogOutfitSlotFromInventorySlot(inventorySlot: any): Enum.TransmogOutfitSlot | undefined;
  function GetUISituationCategoriesAndOptions(): WoW.TransmogSituationCategory[] | undefined;
  function GetUnassignedAtlasForSlot(slot: Enum.TransmogOutfitSlot): string | undefined;
  function GetUnassignedDisplayAtlasForSlot(slot: Enum.TransmogOutfitSlot): string | undefined;
  function GetViewedOutfitSlotInfo(slot: Enum.TransmogOutfitSlot, type: Enum.TransmogType, option: Enum.TransmogOutfitSlotOption): WoW.ViewedTransmogOutfitSlotInfo | undefined;
  function HasPendingOutfitSituations(): boolean;
  function HasPendingOutfitTransmogs(): boolean;
  function InTransmogEvent(): boolean;
  function IsEquippedGearOutfitDisplayed(): boolean;
  function IsEquippedGearOutfitLocked(): boolean;
  function IsLockedOutfit(outfitID: number): boolean;
  function IsSlotWeaponSlot(slot: Enum.TransmogOutfitSlot): boolean;
  function IsTransmogEnabled(): boolean;
  function IsUsableDiscountAvailable(): boolean;
  function IsValidTransmogOutfitName(name: string): boolean;
  function PickupOutfit(outfitID: number): void;
  function ResetOutfitSituations(): void;
  function RevertPendingTransmog(slot: Enum.TransmogOutfitSlot, type: Enum.TransmogType, option: Enum.TransmogOutfitSlotOption): void;
  function SetOutfitSituationsEnabled(enabled: boolean): void;
  function SetOutfitToCustomSet(transmogCustomSetID: number): void;
  function SetOutfitToOutfit(outfitID: number): void;
  function SetOutfitToSet(transmogSetID: number): void;
  function SetPendingTransmog(slot: Enum.TransmogOutfitSlot, type: Enum.TransmogType, option: Enum.TransmogOutfitSlotOption, transmogID: number, displayType: Enum.TransmogOutfitDisplayType): void;
  function SetPendingTransmogSheatheCategory(slot: Enum.TransmogOutfitSlot, option: Enum.TransmogOutfitSlotOption, category: Enum.TransmogOutfitSlotOptionSheatheCategory): void;
  function SetSecondarySlotState(slot: Enum.TransmogOutfitSlot, option: Enum.TransmogOutfitSlotOption, state: boolean): void;
  function SetViewedOptionForSlot(slot: Enum.TransmogOutfitSlot, option: Enum.TransmogOutfitSlotOption): void;
  function SlotHasSecondary(slot: Enum.TransmogOutfitSlot): boolean;
  function TransmogEventActive(): boolean;
  function UpdatePendingSituation(option: WoW.TransmogSituationOption, value: boolean): void;
}
declare namespace C_TransmogSets {
  function ClearLatestSource(): void;
  function ClearNewSource(sourceID: number): void;
  function ClearSetNewSourcesForSlot(transmogSetID: number, slot: number): void;
  function GetAllSets(): WoW.TransmogSetInfo[];
  function GetAllSourceIDs(transmogSetID: number): number[] | undefined;
  function GetAvailableSets(): WoW.TransmogSetInfo[];
  function GetBaseSetID(transmogSetID: number): number | undefined;
  function GetBaseSets(): WoW.TransmogSetInfo[];
  function GetBaseSetsFilter(index: number): boolean | undefined;
  function GetCameraIDs(): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetFilteredBaseSetsCounts(): LuaMultiReturn<[number, number]>;
  function GetFullBaseSetsCounts(): LuaMultiReturn<[number, number]>;
  function GetIsFavorite(transmogSetID: number): LuaMultiReturn<[boolean | undefined, boolean | undefined]>;
  function GetLatestSource(): number;
  function GetSetInfo(transmogSetID: number): WoW.TransmogSetInfo | undefined;
  function GetSetNewSources(transmogSetID: number): number[] | undefined;
  function GetSetPrimaryAppearances(transmogSetID: number): WoW.TransmogSetPrimaryAppearanceInfo[] | undefined;
  function GetSetsContainingSourceID(sourceID: number): number[] | undefined;
  function GetSetsFilter(index: number): boolean | undefined;
  function GetSourceIDsForSlot(transmogSetID: number, slot: number): number[] | undefined;
  function GetSourcesForSlot(transmogSetID: number, slot: number): WoW.AppearanceSourceInfo[] | undefined;
  function GetTransmogSetsClassFilter(): number;
  function GetUsableSets(): WoW.TransmogSetInfo[];
  function GetValidBaseSetsCountsForCharacter(): LuaMultiReturn<[number, number]>;
  function GetValidClassForSet(transmogSetID: number): number | undefined;
  function GetVariantSets(transmogSetID: number): WoW.TransmogSetInfo[] | undefined;
  function HasAnyValidSets(): boolean;
  function HasAvailableSets(): boolean;
  function HasUsableSets(): boolean;
  function IsBaseSetCollected(transmogSetID: number): boolean;
  function IsNewSource(sourceID: number): boolean;
  function IsSetVisible(transmogSetID: number): boolean;
  function IsUsingDefaultBaseSetsFilters(): boolean;
  function IsUsingDefaultSetsFilters(): boolean;
  function SetBaseSetsFilter(index: number, isChecked: boolean): void;
  function SetDefaultBaseSetsFilters(): void;
  function SetDefaultSetsFilters(): void;
  function SetHasNewSources(transmogSetID: number): boolean;
  function SetHasNewSourcesForSlot(transmogSetID: number, slot: number): boolean;
  function SetIsFavorite(transmogSetID: number, isFavorite: boolean): void;
  function SetSetsFilter(index: number, isChecked: boolean): void;
  function SetTransmogSetsClassFilter(classID: number): void;
}
declare namespace C_Tutorial {
  function AbandonTutorialArea(): void;
  function GetCombatEventInfo(): void;
  function ReturnToTutorialArea(): void;
  function SendTutorialStartButtonTelem(skipTutorial: boolean): void;
}
declare namespace C_UI {
  /** True if any display attached has a notch. This does not mean the current view intersects the notch. */
  function DoesAnyDisplayHaveNotch(): boolean;
  /** Region of screen left of screen notch. Zeros if no notch. */
  function GetTopLeftNotchSafeRegion(): LuaMultiReturn<[number, number, number, number]>;
  /** Region of screen right of screen notch. Zeros if no notch. */
  function GetTopRightNotchSafeRegion(): LuaMultiReturn<[number, number, number, number]>;
  function GetUIParent(): Frame;
  function GetWorldFrame(): Frame;
  function Reload(): void;
  /** UIParent will shift down to avoid notch if true. This does not mean there is a notch. */
  function ShouldUIParentAvoidNotch(): boolean;
}
declare namespace C_UIColor {
  function GetColors(): WoW.DBColorExport[];
}
declare namespace C_UIFileAsset {
  /** Returns the numeric file ID associated with a file asset. */
  function GetFileID(asset: string): number | undefined;
  /** Determines whether a file asset is known to the client, either as a shipped asset or a locally existing loose file. */
  function IsKnownFile(asset: string): boolean;
  /** Determines whether a file asset refers to a known loose (local) file. */
  function IsLooseFile(asset: string): boolean;
}
declare namespace C_UIWidgetManager {
  function GetAllWidgetsBySetID(setID: number): WoW.UIWidgetInfo[];
  function GetBelowMinimapWidgetSetID(): number;
  function GetBulletTextListWidgetVisualizationInfo(widgetID: number): WoW.BulletTextListWidgetVisualizationInfo | undefined;
  function GetButtonHeaderWidgetVisualizationInfo(widgetID: number): WoW.ButtonHeaderWidgetVisualizationInfo | undefined;
  function GetCaptureBarWidgetVisualizationInfo(widgetID: number): WoW.CaptureBarWidgetVisualizationInfo | undefined;
  function GetCaptureZoneVisualizationInfo(widgetID: number): WoW.CaptureZoneVisualizationInfo | undefined;
  function GetDiscreteProgressStepsVisualizationInfo(widgetID: number): WoW.DiscreteProgressStepsVisualizationInfo | undefined;
  function GetDoubleIconAndTextWidgetVisualizationInfo(widgetID: number): WoW.DoubleIconAndTextWidgetVisualizationInfo | undefined;
  function GetDoubleStateIconRowVisualizationInfo(widgetID: number): WoW.DoubleStateIconRowVisualizationInfo | undefined;
  function GetDoubleStatusBarWidgetVisualizationInfo(widgetID: number): WoW.DoubleStatusBarWidgetVisualizationInfo | undefined;
  function GetFillUpFramesWidgetVisualizationInfo(widgetID: number): WoW.FillUpFramesWidgetVisualizationInfo | undefined;
  function GetHorizontalCurrenciesWidgetVisualizationInfo(widgetID: number): WoW.HorizontalCurrenciesWidgetVisualizationInfo | undefined;
  function GetIconAndTextWidgetVisualizationInfo(widgetID: number): WoW.IconAndTextWidgetVisualizationInfo | undefined;
  function GetIconTextAndBackgroundWidgetVisualizationInfo(widgetID: number): WoW.IconTextAndBackgroundWidgetVisualizationInfo | undefined;
  function GetIconTextAndCurrenciesWidgetVisualizationInfo(widgetID: number): WoW.IconTextAndCurrenciesWidgetVisualizationInfo | undefined;
  function GetItemDisplayVisualizationInfo(widgetID: number): WoW.ItemDisplayVisualizationInfo | undefined;
  function GetMapPinAnimationWidgetVisualizationInfo(widgetID: number): WoW.MapPinAnimationWidgetVisualizationInfo | undefined;
  function GetObjectiveTrackerWidgetSetID(): number;
  function GetPowerBarWidgetSetID(): number;
  function GetPreyHuntProgressWidgetVisualizationInfo(widgetID: number): WoW.PreyHuntProgressWidgetVisualizationInfo | undefined;
  function GetScenarioHeaderCurrenciesAndBackgroundWidgetVisualizationInfo(widgetID: number): WoW.ScenarioHeaderCurrenciesAndBackgroundWidgetVisualizationInfo | undefined;
  function GetScenarioHeaderDelvesWidgetVisualizationInfo(widgetID: number): WoW.ScenarioHeaderDelvesWidgetVisualizationInfo | undefined;
  function GetScenarioHeaderTimerWidgetVisualizationInfo(widgetID: number): WoW.ScenarioHeaderTimerWidgetVisualizationInfo | undefined;
  function GetSpacerVisualizationInfo(widgetID: number): WoW.SpacerVisualizationInfo | undefined;
  function GetSpellDisplayVisualizationInfo(widgetID: number): WoW.SpellDisplayVisualizationInfo | undefined;
  function GetStackedResourceTrackerWidgetVisualizationInfo(widgetID: number): WoW.StackedResourceTrackerWidgetVisualizationInfo | undefined;
  function GetStatusBarWidgetVisualizationInfo(widgetID: number): WoW.StatusBarWidgetVisualizationInfo | undefined;
  function GetTextColumnRowVisualizationInfo(widgetID: number): WoW.TextColumnRowVisualizationInfo | undefined;
  function GetTextWithStateWidgetVisualizationInfo(widgetID: number): WoW.TextWithStateWidgetVisualizationInfo | undefined;
  function GetTextWithSubtextWidgetVisualizationInfo(widgetID: number): WoW.TextWithSubtextWidgetVisualizationInfo | undefined;
  function GetTextureAndTextRowVisualizationInfo(widgetID: number): WoW.TextureAndTextRowVisualizationInfo | undefined;
  function GetTextureAndTextVisualizationInfo(widgetID: number): WoW.TextureAndTextVisualizationInfo | undefined;
  function GetTextureWithAnimationVisualizationInfo(widgetID: number): WoW.TextureWithAnimationVisualizationInfo | undefined;
  function GetTopCenterWidgetSetID(): number;
  function GetTugOfWarWidgetVisualizationInfo(widgetID: number): WoW.TugOfWarWidgetVisualizationInfo | undefined;
  function GetUnitPowerBarWidgetVisualizationInfo(widgetID: number): WoW.UnitPowerBarWidgetVisualizationInfo | undefined;
  function GetWidgetSetInfo(widgetSetID: number): WoW.UIWidgetSetInfo | undefined;
  function GetZoneControlVisualizationInfo(widgetID: number): WoW.ZoneControlVisualizationInfo | undefined;
  function RegisterUnitForWidgetUpdates(unitToken: string, isGuid?: boolean): void;
  function SetProcessingUnit(unit?: string): void;
  function SetProcessingUnitGuid(unit?: string): void;
  function UnregisterUnitForWidgetUpdates(unitToken: string, isGuid?: boolean): void;
}
declare namespace C_UnitAuras {
  /** Registers a sound for an aura event. The sound is stopped after five seconds of playback. The throttleSeconds value must be between 0 and 5 seconds, inclusive. */
  function AddAuraSound(trigger: Enum.UnitAuraSoundTrigger, sound: WoW.UnitAuraSoundInfo): number | undefined;
  function AddBlockedAura(unit: string, auraInstanceID: number): void;
  function AddPrivateAuraAnchor(args: WoW.AddPrivateAuraAnchorArgs): number | undefined;
  function AuraIsBigDefensive(spellID: MaybeSecret<string | number>): boolean;
  function AuraIsPrivate(spellID: MaybeSecret<string | number>): boolean;
  function CancelAuraByInstanceID(unit: string, auraInstanceID: number): void;
  function ClearBlockedAuras(unit: string): void;
  /** Returns true if an aura instance will expire after a certain amount of time. Secret: SecretWhenUnitAuraRestricted. */
  function DoesAuraHaveExpirationTime(auraInstanceUnit: string, auraInstanceID: number): MaybeSecret<boolean>;
  /** Formats a string for displaying the number of applications an aura has present. Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraApplicationDisplayCount(auraInstanceUnit: string, auraInstanceID: number, minDisplayCount?: number, maxDisplayCount?: number): MaybeSecret<string>;
  /** Returns the base duration of the given spell (or aura). Takes an optional spellID to use as the new duration if that cannot be derived from the aura, if that value isn't supplied the aura's spellID will be used Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraBaseDuration(auraInstanceUnit: MaybeSecret<string>, auraInstanceID: MaybeSecret<number>, spellID?: MaybeSecret<string | number>): MaybeSecret<number> | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraCasterGUID(auraInstanceUnit: MaybeSecret<string>, auraInstanceID: MaybeSecret<number>): MaybeSecret<string> | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraDataByAuraInstanceID(unit: string, auraInstanceID: number): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraDataByIndex(unit: string, index: number, filter?: any): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraDataBySlot(unit: string, slot: number): any | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetAuraDataBySpellName(unit: string, spellName: string, filter?: any): any | undefined;
  /** Queries the dispel type associated with an aura instance and remaps it to a color via a curve, with the dispel type ID used as the 'x' value. Secret: SecretWhenCurveSecret, SecretWhenUnitAuraRestricted. */
  function GetAuraDispelTypeColor(auraInstanceUnit: string, auraInstanceID: number, curve: LuaColorCurveObject): any;
  function GetAuraDuration(auraInstanceUnit: string, auraInstanceID: number): LuaDurationObject;
  function GetAuraSlots(unit: string, filter?: any, maxSlots?: number, continuationToken?: number): LuaMultiReturn<[number | undefined, number]>;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetBuffDataByIndex(unit: string, index: number, filter?: any): any | undefined;
  function GetCooldownAuraBySpellID(spellID: MaybeSecret<string | number>): number | undefined;
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetDebuffDataByIndex(unit: string, index: number, filter?: any): any | undefined;
  /** Returns the alerts passed to SetGroupBuffVisualAlerts plus an entry for every linked rank spell of those group buffs. */
  function GetGroupBuffVisualAlerts(): WoW.GroupBuffVisualAlertInfo[];
  /** Returns the spell IDs passed to SetHiddenGroupBuffs plus every linked rank spell of those group buffs. */
  function GetHiddenGroupBuffs(): number[];
  /** Secret: SecretWhenUnitAuraRestricted. */
  function GetPlayerAuraBySpellID(spellID: MaybeSecret<string | number>): any | undefined;
  /** Returns the client-predicted amount of time that a new spellcast of the same spell would carry over to the new application of that aura. Takes an optional spellID to use as the new duration if that cannot be derived from the aura, if that value isn't supplied the aura's spellID will be used Secret: SecretWhenUnitAuraRestricted. */
  function GetRefreshCarryOverDuration(auraInstanceUnit: MaybeSecret<string>, auraInstanceID: MaybeSecret<number>, spellID?: MaybeSecret<string | number>): MaybeSecret<number> | undefined;
  /** Returns the client-predicted new duration of this aura if it were cast again right now. Takes an optional spellID to use as the new duration if that cannot be derived from the aura, if that value isn't supplied the aura's spellID will be used Secret: SecretWhenUnitAuraRestricted. */
  function GetRefreshExtendedDuration(auraInstanceUnit: MaybeSecret<string>, auraInstanceID: MaybeSecret<number>, spellID?: MaybeSecret<string | number>): MaybeSecret<number> | undefined;
  /** Returns the first instance of an aura on a unit matching a given spell ID. Returns nil if no such aura is found. Additionally can return nil if querying a unit that is not visible (eg. party members on other maps). Secret: SecretWhenUnitAuraRestricted. */
  function GetUnitAuraBySpellID(unit: string, spellID: MaybeSecret<string | number>): any | undefined;
  function GetUnitAuraInstanceIDs(unit: string, filter: any, maxCount?: number, sortRule?: Enum.UnitAuraSortRule, sortDirection?: Enum.UnitAuraSortDirection): number[];
  function GetUnitAuras(unit: string, filter: any, maxCount?: number, sortRule?: Enum.UnitAuraSortRule, sortDirection?: Enum.UnitAuraSortDirection): any[];
  function IsAuraFilteredOutByInstanceID(unit: string, auraInstanceID: number, filter: any): boolean;
  function RemoveAuraSound(auraSoundID: number): void;
  function RemovePrivateAuraAnchor(anchorID: number): void;
  function ResetAuraDataProvider(): void;
  function SetGroupBuffVisualAlerts(visualAlerts: WoW.GroupBuffVisualAlertInfo[]): void;
  function SetHiddenGroupBuffs(spellIDs: number[]): void;
  function SetPrivateWarningTextAnchor(parent: Frame, anchor?: WoW.AnchorBinding): void;
  function SwitchAuraDataProvider(): void;
  function WantsAlteredForm(unit: string): boolean;
}
declare namespace C_UserFeedback {
  function SubmitBug(bugInfo: string, suppressNotification?: boolean): boolean;
  function SubmitSuggestion(suggestion: string): boolean;
}
declare namespace C_VideoOptions {
  function AreHighResTexturesAvailable(): boolean;
  function GetCurrentGameWindowSize(): any;
  function GetDefaultGameWindowSize(monitor: number): any;
  function GetGameWindowSizes(monitor: number, fullscreen: boolean): any[];
  function GetGxAdapterInfo(): WoW.GxAdapterInfoDetails[];
  function IsLinearEnabledOnStart(): boolean;
  function IsOutlineModeSupported(): boolean;
  function IsPBRWaterSupported(): boolean;
  function IsSecondaryLightingSupported(): boolean;
  function IsSpellVisualDensitySystemSupported(): boolean;
  function SetGameWindowSize(x: number, y: number): void;
}
declare namespace C_VignetteInfo {
  function FindBestUniqueVignette(vignetteGUIDs: string[]): number | undefined;
  function GetHealthPercent(vignetteGUID: string): number | undefined;
  function GetRecommendedGroupSize(vignetteGUID: string): LuaMultiReturn<[number | undefined, number | undefined]>;
  function GetVignetteInfo(vignetteGUID: string): WoW.VignetteInfo | undefined;
  function GetVignettePosition(vignetteGUID: string, uiMapID: number): LuaMultiReturn<[any | undefined, number | undefined]>;
  function GetVignettes(): string[];
}
declare namespace C_VoiceChat {
  function ActivateChannel(channelID: number): void;
  function ActivateChannelTranscription(channelID: number): void;
  function BeginLocalCapture(listenToLocalUser: boolean): void;
  function CanAccessSettings(): boolean;
  function CanPlayerUseVoiceChat(): boolean;
  function CreateChannel(channelDisplayName: string): Enum.VoiceChatStatusCode;
  function DeactivateChannel(channelID: number): void;
  function DeactivateChannelTranscription(channelID: number): void;
  function EndLocalCapture(): void;
  function GetActiveChannelID(): number | undefined;
  function GetActiveChannelType(): Enum.ChatChannelType | undefined;
  function GetActiveVoiceProviderID(): Enum.VoiceProviderID;
  function GetAvailableInputDevices(): WoW.VoiceAudioDevice[] | undefined;
  function GetAvailableOutputDevices(): WoW.VoiceAudioDevice[] | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetChannel(channelID: number): MaybeSecret<WoW.VoiceChatChannel> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetChannelForChannelType(channelType: Enum.ChatChannelType): MaybeSecret<WoW.VoiceChatChannel> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetChannelForCommunityStream(clubId: string, streamId: string): MaybeSecret<WoW.VoiceChatChannel> | undefined;
  function GetCommunicationMode(): Enum.CommunicationMode | undefined;
  function GetCurrentVoiceChatConnectionStatusCode(): Enum.VoiceChatStatusCode | undefined;
  function GetInputVolume(): number | undefined;
  function GetJoinClubVoiceChannelError(clubId: string): Enum.VoiceChannelErrorReason | undefined;
  function GetLocalPlayerActiveChannelMemberInfo(): WoW.VoiceChatMember | undefined;
  function GetLocalPlayerMemberID(channelID: number): number | undefined;
  function GetMasterVolumeScale(): number;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetMemberGUID(memberID: number, channelID: number): MaybeSecret<string>;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetMemberID(channelID: number, memberGUID: string): MaybeSecret<number> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetMemberInfo(memberID: number, channelID: number): MaybeSecret<WoW.VoiceChatMember> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function GetMemberName(memberID: number, channelID: number): MaybeSecret<string> | undefined;
  function GetMemberVolume(playerLocation: any): number | undefined;
  function GetOutputVolume(): number | undefined;
  function GetPTTButtonPressedState(): boolean | undefined;
  function GetProcesses(): WoW.VoiceChatProcess[] | undefined;
  function GetPushToTalkBinding(): string[] | undefined;
  function GetRemoteTtsVoices(): WoW.VoiceTtsVoiceType[];
  function GetTtsVoices(): WoW.VoiceTtsVoiceType[];
  function GetVADSensitivity(): number | undefined;
  function IsChannelJoinPending(channelType: Enum.ChatChannelType, clubId?: string, streamId?: string): boolean;
  function IsDeafened(): boolean | undefined;
  function IsEnabled(): boolean;
  function IsLoggedIn(): boolean;
  function IsMemberLocalPlayer(memberID: number, channelID: number): boolean;
  function IsMemberMuted(playerLocation: any): boolean | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function IsMemberMutedForAll(memberID: number, channelID: number): MaybeSecret<boolean> | undefined;
  /** Secret: SecretInChatMessagingLockdown. */
  function IsMemberSilenced(memberID: number, channelID: number): MaybeSecret<boolean> | undefined;
  function IsMuted(): boolean | undefined;
  function IsParentalDisabled(): boolean;
  function IsParentalMuted(): boolean;
  function IsPlayerUsingVoice(playerLocation: any): boolean;
  function IsSilenced(): boolean | undefined;
  function IsSpeakForMeActive(): boolean;
  function IsSpeakForMeAllowed(): boolean;
  function IsTranscribing(): boolean;
  function IsTranscriptionAllowed(): boolean;
  function IsVoiceChatConnected(): boolean;
  function LeaveChannel(channelID: number): void;
  function Login(channelType?: Enum.ChatChannelType): Enum.VoiceChatStatusCode;
  function Logout(): Enum.VoiceChatStatusCode;
  /** Once the UI has enumerated all channels, use this to reset the channel discovery state, it will be updated again if appropriate */
  function MarkChannelsDiscovered(): void;
  function RequestJoinAndActivateCommunityStreamChannel(clubId: string, streamId: string): void;
  function RequestJoinChannelByChannelType(channelType: Enum.ChatChannelType, autoActivate?: boolean): void;
  /** Changes the active voice provider to the party voice provider, or to the preferred voice provider when the party has none. */
  function RestoreActiveVoiceProvider(): boolean;
  /** Changes the active voice provider without changing the preferred voice provider. */
  function SetActiveVoiceProvider(voiceProviderID: Enum.VoiceProviderID): boolean;
  function SetCommunicationMode(communicationMode: Enum.CommunicationMode): void;
  function SetDeafened(isDeafened: boolean): void;
  function SetInputDevice(deviceID: string): void;
  function SetInputVolume(volume: number): void;
  function SetMasterVolumeScale(scale: number): void;
  function SetMemberMuted(playerLocation: any, muted: boolean): void;
  /** Adjusts member volume across all channels */
  function SetMemberVolume(playerLocation: any, volume: number): void;
  function SetMuted(isMuted: boolean): void;
  function SetOutputDevice(deviceID: string): void;
  function SetOutputVolume(volume: number): void;
  function SetPortraitTexture(textureObject: Texture, memberID: number, channelID: number): void;
  function SetPushToTalkBinding(keys: string[]): void;
  function SetVADSensitivity(sensitivity: number): void;
  /** Use this while loading to determine if the UI should attempt to rediscover the previously joined/active voice channels */
  function ShouldDiscoverChannels(): boolean;
  function SpeakRemoteTextSample(text: string): void;
  /** SpeakText also supports XML TTS tags on Windows including bookmarks - see SAPI XML TTS Tutorial in Microsoft's online documentation for more information. */
  function SpeakText(voiceID: number, text: MaybeSecret<string>, rate: number, volume: number, overlap?: boolean): void;
  function StopSpeakingText(): void;
  function ToggleDeafened(): void;
  function ToggleMemberMuted(playerLocation: any): void;
  function ToggleMuted(): void;
}
declare namespace C_WarbandScene {
  function GetRandomEntryID(): number;
  function GetWarbandSceneEntry(warbandSceneID: number): WoW.WarbandSceneEntry | undefined;
  function HasWarbandScene(warbandSceneID: number): boolean;
  function IsFavorite(warbandSceneID: number): boolean;
  function SearchWarbandSceneEntries(searchParams: WoW.WarbandSceneSearchInfo): number[];
  function SetFavorite(warbandSceneID: number, favorite: boolean): void;
  function WarbandScenesAvailable(): boolean;
}
declare namespace C_Weather {
  /** C_Weather the outlook is favorable. */
  function GetCurrentWeather(): WoW.WeatherInfo;
}
declare namespace C_WeeklyRewards {
  function AreRewardsForCurrentRewardPeriod(): boolean;
  function CanClaimRewards(): boolean;
  function ClaimReward(id: number): void;
  function CloseInteraction(): void;
  function GetActivities(type?: any): WoW.WeeklyRewardActivityInfo[];
  function GetActivityEncounterInfo(type: any, index: number): WoW.WeeklyRewardActivityEncounterInfo[] | undefined;
  function GetConquestWeeklyProgress(): WoW.ConquestWeeklyProgress;
  function GetDifficultyIDForActivityTier(activityTierID: number): number | undefined;
  function GetExampleRewardItemHyperlinks(id: number): LuaMultiReturn<[string | undefined, string | undefined]>;
  function GetItemHyperlink(itemDBID: any): string | undefined;
  function GetNextActivitiesIncrease(activityTierID: number, level: number): LuaMultiReturn<[boolean, number | undefined, number | undefined, number | undefined]>;
  function GetNextMythicPlusIncrease(mythicPlusLevel: number): LuaMultiReturn<[boolean, number | undefined, number | undefined]>;
  function GetNumCompletedDungeonRuns(): LuaMultiReturn<[number, number, number]>;
  function GetSortedProgressForActivity(type: any, combineSharedDifficulty: boolean): WoW.WeeklyRewardActivityTierProgress[];
  function HasAvailableRewards(): boolean;
  function HasGeneratedRewards(): boolean;
  function HasInteraction(): boolean;
  function IsWeeklyChestRetired(): boolean;
  function OnUIInteract(): void;
  function ShouldShowFinalRetirementMessage(): boolean;
  function ShouldShowRetirementMessage(): boolean;
}
declare namespace C_WorldLootObject {
  function DoesSlotMatchInventoryType(slot: number, inventoryType: Enum.InventoryType): boolean;
  function GetWorldLootObjectDistanceSquared(unitToken: string): number | undefined;
  function GetWorldLootObjectInfo(unitToken: string): WoW.WorldLootObjectInfo | undefined;
  function GetWorldLootObjectInfoByGUID(objectGUID: string): WoW.WorldLootObjectInfo | undefined;
  function IsWorldLootObject(unitToken: string): boolean;
  function IsWorldLootObjectByGUID(guid: string): boolean;
  function IsWorldLootObjectInRange(unitToken: string): boolean;
  function OnWorldLootObjectClick(unitToken: string, isLeftClick: boolean): void;
}
declare namespace C_WorldSafeLocsUIInternal {
  function GetWorldSafeLocs(): WoW.WorldSafeLocInfo[];
}
declare namespace C_WowSurvey {
  function OpenSurvey(): void;
  function TriggerSurveyServe(deliveryMoment: Enum.SurveyDeliveryMoment): void;
}
declare namespace C_WowTokenUI {
  function ShouldDisplayInAuctionHouse(): boolean;
  function StartTokenSell(tokenGUID: string): void;
}
declare namespace C_XMLUtil {
  function GetTemplateInfo(name: string): WoW.XMLTemplateInfo | undefined;
  function GetTemplates(): WoW.XMLTemplateListInfo[];
}
declare namespace C_ZoneAbility {
  function GetActiveAbilities(): WoW.ZoneAbilityInfo[];
  function GetZoneAbilityIcon(zoneAbilitySpellID: number): number | undefined;
}
declare namespace math {
  /** Clamps a value to the inclusive range defined by the minimum and maximum values. */
  function clamp(value: number, minimum: number, maximum: number): number;
  /** Returns whether a value is finite. */
  function isfinite(value: number): boolean;
  /** Returns whether a value is positive or negative infinity. */
  function isinf(value: number): boolean;
  /** Returns whether a value is NaN. */
  function isnan(value: number): boolean;
  /** Linearly interpolates between two values. */
  function lerp(startValue: number, endValue: number, amount: number): number;
  /** Returns the relative position of a value within a range, where the minimum maps to 0 and the maximum maps to 1. */
  function normalize(value: number, minimum: number, maximum: number): number;
  /** Maps a value from one range to the corresponding position in another range. */
  function remap(value: number, sourceMinimum: number, sourceMaximum: number, destinationMinimum: number, destinationMaximum: number): number;
  /** Rounds a value to the specified number of decimal places, with halfway values rounded away from zero. */
  function round(value: number, decimalPlaces?: number): number;
  /** Clamps a value to the inclusive range [0, 1]. */
  function saturate(value: number): number;
  /** Returns -1 for negative values, 0 for zero, and 1 for positive values. */
  function sign(value: number): number;
  /** Wraps a value into the half-open range [minimum, maximum). */
  function wrap(value: number, minimum: number, maximum: number): number;
}
declare namespace string {
  /** Returns a string with all bytes in the specified character set removed from the start. */
  function ltrim(str: string, characters?: string): string;
  /** Returns a string with all bytes in the specified character set removed from the end. */
  function rtrim(str: string, characters?: string): string;
  /** Returns true if a string contains the specified literal substring. */
  function contains(str: string, substring: string): boolean;
  /** Returns true if a string ends with the specified suffix. */
  function endswith(str: string, suffix: string): boolean;
  /** Returns true if a string starts with the specified prefix. */
  function startswith(str: string, prefix: string): boolean;
  /** Returns a string with all bytes in the specified character set removed from both ends. */
  function trim(str: string, characters?: string): string;
}
declare namespace table {
  /** Returns true if any value in the table compares equal to the specified value. */
  function contains(table: any, value?: any): boolean;
  /** Returns the number of entries in the table. Secret: SecretWhenLuaTableHasSecretKeys. */
  function count(table: any): MaybeSecret<number>;
  /** Creates an empty table with storage preallocated for the specified number of array and non-array entries. */
  function create(arraySizeHint: number, nodeSizeHint?: number): any;
  /** Returns the first integer index whose value compares equal to the specified value, searching consecutively from index 1 until the first nil value. */
  function indexof(table: any, value?: any): number | undefined;
  /** Marks a supplied table as frozen, preventing any modifications to its contents, or replacement of its metatable. If the table has a pre-existing metatable with a '__newindex' table or function, assignments will pass through without raising errors. For tainted code, only tables created by the same addon making this function call are permitted to be frozen. */
  function freeze(table: any): any;
  /** Returns an array containing the keys of the specified table. */
  function keys(table: any): any;
  /** Returns detailed information about the number and distribution of entries in the table. Secret: SecretWhenLuaTableHasSecretKeys. */
  function getcountinfo(table: any): LuaMultiReturn<[MaybeSecret<number>, MaybeSecret<number>, MaybeSecret<number>]>;
  /** Returns an array containing the values of the specified table. */
  function values(table: any): any;
  /** Returns true if the table contains no entries. Secret: SecretWhenLuaTableHasSecretKeys. */
  function isempty(table: any): MaybeSecret<boolean>;
  /** Returns true if a table has been marked as frozen. */
  function isfrozen(table: any): boolean;
  /** Removes the value at the specified integer index by replacing it with the last value in the array and shortening the array by one element. The order of values in the array is not preserved. */
  function removeunordered(table: any, index?: number): any | undefined;
  /** Removes all values equal to the specified value from the array portion of a table. */
  function removevalue(table: any, value?: any): number;
}
