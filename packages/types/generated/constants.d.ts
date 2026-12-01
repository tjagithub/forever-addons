declare namespace Constants {
  const AuctionConstants: {
    readonly DEFAULT_AUCTION_PRICE_MULTIPLIER: number;
  };
  const CAAConstants: {
    readonly CAAEnabledDefault: boolean;
    readonly CAAVoiceDefault: number;
    readonly CAASayCombatStartDefault: boolean;
    readonly CAASayCombatEndDefault: boolean;
    readonly CAAPlayerHealthPercentDefault: number;
    readonly CAAPlayerHealthFormatDefault: number;
    readonly CAAPulsePlayerHealthPercentDefault: number;
    readonly CAATargetNameDefault: boolean;
    readonly CAATargetHealthPercentDefault: number;
    readonly CAATargetHealthFormatDefault: number;
    readonly CAATargetDeathBehaviorDefault: number;
    readonly CAASayIfTargetedDefault: number;
    readonly CAAPartyHealthPercentDefault: number;
    readonly CAAPlayerCastModeDefault: number;
    readonly CAAPlayerCastFormatDefault: number;
    readonly CAATargetCastModeDefault: number;
    readonly CAATargetCastFormatDefault: number;
    readonly CAAInterruptCastDefault: number;
    readonly CAAInterruptCastSuccessDefault: number;
    readonly CAASayYourDebuffsDefault: boolean;
    readonly CAASayYourDebuffsFormatDefault: number;
    readonly CAASayYourDebuffsMinDurationDefault: number;
    readonly CAASayYourDebuffsMinDurationMin: number;
    readonly CAASayYourDebuffsMinDurationMax: number;
    readonly CAASayYourDebuffsMinDurationStep: number;
    readonly CAADebuffSelfAlertDefault: number;
    readonly CAAPlayerResourcePercentDefault: number;
    readonly CAAPlayerResourceFormatDefault: number;
    readonly CAAMinCastTimeMin: number;
    readonly CAAMinCastTimeMax: number;
    readonly CAAMinCastTimeDefault: number;
    readonly CAAMinCastTimeStep: number;
    readonly CAAThrottleMin: number;
    readonly CAAThrottleMax: number;
    readonly CAAThrottleDefault: number;
    readonly CAAThrottleStep: number;
    readonly CAAFrequencyMin: number;
    readonly CAAFrequencyMax: number;
    readonly CAAFrequencyDefault: number;
    readonly CAASampleTextThrottleTime: number;
    readonly CAASamePercentThrottleTime: number;
  };
  const CalendarGetEventTypeConstants: {
    readonly DEFAULT_CALENDAR_GET_EVENT_TYPE: Enum.CalendarGetEventType;
  };
  const Callings: {
    readonly MaxCallings: number;
  };
  const CatalogShopVirtualCurrencyConstants: {
    readonly HEARTHSTEEL_VC_CURRENCY_CODE: string;
    readonly TRADERS_TENDER_VC_CURRENCY_CODE: string;
  };
  const CharCustomizationConstants: {
    readonly CHAR_CUSTOMIZE_CUSTOM_DISPLAY_OPTION_FIRST: Enum.CharCustomizationType;
    readonly CHAR_CUSTOMIZE_CUSTOM_DISPLAY_OPTION_LAST: Enum.CharCustomizationType;
    readonly NUM_CUSTOM_DISPLAY: number;
    readonly NAME_RESERVATION_DAYS: number;
  };
  const ChatFrameConstants: {
    readonly MaxChatWindows: number;
    readonly MaxChatChannels: number;
    readonly MaxCharacterNameBytes: number;
  };
  const CombatLogMessageLimits: {
    readonly CombatLogDefaultMessageLimit: number;
    readonly CombatLogMaximumMessageLimit: number;
  };
  const CombatLogObjectMasks: {
    readonly COMBATLOG_OBJECT_AFFILIATION_MASK: Enum.CombatLogObject;
    readonly COMBATLOG_OBJECT_REACTION_MASK: Enum.CombatLogObject;
    readonly COMBATLOG_OBJECT_CONTROL_MASK: Enum.CombatLogObject;
    readonly COMBATLOG_OBJECT_TYPE_MASK: Enum.CombatLogObject;
    readonly COMBATLOG_OBJECT_SPECIAL_MASK: Enum.CombatLogObject;
  };
  const CombatLogObjectTargetMasks: {
    readonly COMBATLOG_OBJECT_RAID_TARGET_MASK: Enum.CombatLogObjectTarget;
    readonly COMBATLOG_OBJECT_RAID_MASK: Enum.CombatLogObjectTarget;
  };
  const ContentTrackingConsts: {
    readonly MaxTrackedCollectableSources: number;
    readonly MaxTrackedAchievements: number;
  };
  const CooldownFrameDefaults: {
    readonly COOLDOWN_DEFAULT_COUNTDOWN_ABBREV_THRESHOLD_MS: number;
    readonly COOLDOWN_DEFAULT_COUNTDOWN_MILLISECOND_THRESHOLD_MS: number;
    readonly COOLDOWN_DEFAULT_COUNTDOWN_MINIMUM_DURATION_MS: number;
    readonly COOLDOWN_DEFAULT_BLING_DURATION_MS: number;
    readonly COOLDOWN_DEFAULT_USE_AURA_DISPLAY_TIME: boolean;
  };
  const CooldownViewerUIConstants: {
    readonly COOLDOWN_VIEWER_LINKED_SPELLS_SIZE: number;
    readonly COOLDOWN_VIEWER_CATEGORY_SET_SIZE: number;
    readonly COOLDOWN_VIEWER_SPEC_AGNOSTIC_PARENT_ID: number;
    readonly COOLDOWN_VIEWER_COMBAT_POTION_ICON_FID: number;
    readonly COOLDOWN_VIEWER_HEALTH_POTION_ICON_FID: number;
    readonly COOLDOWN_VIEWER_HEALTHSTONE_ICON_FID: number;
  };
  const CraftingOrderConsts: {
    readonly MAX_CRAFTING_ORDER_FAVORITE_RECIPES: number;
    readonly NPC_CRAFTING_ORDER_NUM_SUPPORTED_REWARDS: number;
  };
  const CurrencyConsts: {
    readonly PLAYER_CURRENCY_CLIENT_FLAGS: Enum.PlayerCurrencyFlagsDbFlags;
    readonly MAX_CURRENCY_QUANTITY: number;
    readonly CONQUEST_ARENA_AND_BG_META_CURRENCY_ID: number;
    readonly CONQUEST_RATED_BG_META_CURRENCY_ID: number;
    readonly CONQUEST_ASHRAN_META_CURRENCY_ID: number;
    readonly ACCOUNT_WIDE_HONOR_CURRENCY_ID: number;
    readonly ACCOUNT_WIDE_HONOR_LEVEL_CURRENCY_ID: number;
    readonly CONQUEST_CURRENCY_ID: number;
    readonly CONQUEST_POINTS_CURRENCY_ID: number;
    readonly CONQUEST_ARENA_META_CURRENCY_ID: number;
    readonly CONQUEST_BG_META_CURRENCY_ID: number;
    readonly HONOR_CURRENCY_ID: number;
    readonly CLASSIC_HONOR_CURRENCY_ID: number;
    readonly ARTIFACT_KNOWLEDGE_CURRENCY_ID: number;
    readonly WAR_RESOURCES_CURRENCY_ID: number;
    readonly ECHOES_OF_NYALOTHA_CURRENCY_ID: number;
    readonly DRAGON_ISLES_SUPPLIES_CURRENCY_ID: number;
    readonly QUESTIONMARK_INV_ICON: number;
    readonly PVP_CURRENCY_CONQUEST_ALLIANCE_INV_ICON: number;
    readonly PVP_CURRENCY_CONQUEST_HORDE_INV_ICON: number;
    readonly PVP_CURRENCY_HONOR_ALLIANCE_INV_ICON: number;
    readonly PVP_CURRENCY_HONOR_HORDE_INV_ICON: number;
    readonly CURRENCY_ID_RENOWN: number;
    readonly CURRENCY_ID_RENOWN_KYRIAN: number;
    readonly CURRENCY_ID_RENOWN_VENTHYR: number;
    readonly CURRENCY_ID_RENOWN_NIGHT_FAE: number;
    readonly CURRENCY_ID_RENOWN_NECROLORD: number;
    readonly CURRENCY_ID_WILLING_SOUL: number;
    readonly CURRENCY_ID_RESERVOIR_ANIMA: number;
    readonly CURRENCY_ID_PERKS_PROGRAM_DISPLAY_INFO: number;
    readonly CURRENCY_ID_RENOWN_PVP_RANK: number;
    readonly CURRENCY_ID_RENOWN_LEGACY: number;
    readonly IMMEDIATE_CURRENCY_WALLET_ITEM_ID: number;
    readonly CURRENCY_WALLET_TYPE_WOWMONEY: number;
  };
  const DeathRecapConsts: {
    readonly SWING_DAMAGE_SPELL_ID: number;
  };
  const DelvesConsts: {
    readonly DELVES_MIN_PLAYER_LEVEL_CONTENT_TUNING_ID: number;
    readonly DELVES_NORMAL_KEY_CURRENCY_ID: number;
    readonly DELVES_COMPANION_INFO_SELECTION_CHARACTER_DATA_ELEMENT_ID: number;
    readonly DELVES_COMPANION_TOOLTIP_WIDGET_SET_ID: number;
    readonly DELVES_COMPANION_BRANN_CREATURE_ID: number;
    readonly DELVES_COMPANION_VALEERA_CREATURE_ID: number;
  };
  const EditModeConsts: {
    readonly EditModeDefaultGridSpacing: number;
    readonly EditModeMinGridSpacing: number;
    readonly EditModeMaxGridSpacing: number;
    readonly EditModeMaxLayoutsPerType: number;
  };
  const EditModeLayoutConsts_Mainline: {
    readonly EditModeDefaultLayout: Enum.EditModePresetLayouts;
  };
  const EncodingLimits: {
    readonly EncodingDecompressSizeLimit: number;
    readonly EncodingDeserializeSizeLimit: number;
    readonly EncodingStackSizeLimit: number;
  };
  const EncounterTimelineEventConstants: {
    readonly ENCOUNTER_TIMELINE_INVALID_EVENT: number;
    readonly ENCOUNTER_TIMELINE_RESERVED_EVENT_COUNT: number;
  };
  const EncounterTimelineIconMasks: {
    readonly EncounterTimelineTankAlertIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineHealerAlertIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineDamageAlertIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineDeadlyIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineDispelIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineEnrageIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineAllIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineRoleIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineOtherIcons: Enum.EncounterEventIconmask;
    readonly EncounterTimelineNoIcons: Enum.EncounterEventIconmask;
  };
  const EventScheduler: {
    readonly SCHEDULED_EVENT_REMINDER_WARNING_SECONDS: number;
    readonly SCHEDULED_EVENT_FUTURE_LIMIT: number;
    readonly SCHEDULED_EVENT_REMINDER_DEAD_SECONDS: number;
    readonly SCHEDULED_EVENT_PAST_LIMIT_SECONDS: number;
  };
  const GamepadActionBarConstants: {
    readonly NUM_SLOTS_PER_GAMEPAD_ACTION_BAR_GROUP: number;
    readonly NUM_GROUPS_PER_GAMEPAD_ACTION_BAR: number;
    readonly NUM_SLOTS_PER_GAMEPAD_ACTION_BAR: number;
    readonly NUM_PAGEABLE_BARS_IN_GAMEPAD_ACTION_BAR_PAGE_UNIT: number;
    readonly NUM_PAGEABLE_SLOTS_PER_GAMEPAD_ACTION_BAR_PAGE_UNIT_STANDARD_PAGE: number;
    readonly NUM_RESERVED_SLOTS_PER_GAMEPAD_ACTION_BAR_PAGE_UNIT: number;
    readonly NUM_PAGES_PER_GAMEPAD_ACTION_BAR_PAGE_UNIT: number;
    readonly NUM_STANDARD_PAGES_PER_GAMEPAD_ACTION_BAR_PAGE_UNIT: number;
    readonly GAMEPAD_ACTION_BAR_PAGE_UNIT_SPECIAL_PAGE_INDEX: number;
    readonly NUM_PAGEABLE_SLOTS_PER_GAMEPAD_ACTION_BAR_PAGE_UNIT: number;
    readonly NUM_GAMEPAD_STANCE_ACTION_BARS: number;
  };
  const GroupBuffUIConstants: {
    readonly GROUP_BUFF_ITEM_LIST_SIZE: number;
  };
  const HousingCatalogConsts: {
    readonly HOUSING_CATALOG_FEATURED_CATEGORY_ID: number;
    readonly HOUSING_CATALOG_ALL_CATEGORY_ID: number;
    readonly HOUSING_CATALOG_DECOR_MODELSCENEID_DEFAULT: number;
  };
  const HousingConsts: {
    readonly NeighborhoodNameMaxCharacters: number;
    readonly NeighborhoodNameMinCharacters: number;
    readonly BlueprintNameMaxCharacters: number;
    readonly BlueprintNameMinCharacters: number;
    readonly HOUSING_BLUEPRINTS_MAX_PER_BNET_ACCOUNT: number;
    readonly HOUSING_BLUEPRINTS_MAX_BACKUPS_PER_BNET_ACCOUNT: number;
  };
  const ITEM_WEAPON_SUBCLASSConstants: {
    readonly ITEM_WEAPON_SUBCLASS_NONE: Enum.ItemWeaponSubclass;
    readonly ITEM_WEAPON_SUBCLASS_MASK: number;
    readonly ITEM_WEAPON_SUBCLASS_IS2HWEAPON_MASK: number;
    readonly ITEM_WEAPON_SUBCLASS_USES2HANDS_MASK: number;
    readonly ITEM_WEAPON_SUBCLASS_ISRANGEDWEAPON_MASK: number;
    readonly ITEM_WEAPON_SUBCLASS_ISTWOHANDEDRANGEDWEAPON_MASK: number;
    readonly ITEM_WEAPON_SUBCLASS_ISMAINHANDWEAPON_NONRANGED_MASK: number;
  };
  const ITEM_WEAPON_SUBCLASSConstants_PostMists: {
    readonly ITEM_WEAPON_SUBCLASS_ISTITANSGRIPWEAPON_MASK: number;
  };
  const InventoryConstants: {
    readonly NumBagSlots: number;
    readonly NumCharacterBankSlots: number;
    readonly NumReagentBagSlots: number;
    readonly NumAccountBankSlots: number;
    readonly MAX_TRANSACTION_BANK_TABS: number;
  };
  const ItemConsts: {
    readonly NUM_ITEM_ENCHANTMENT_SOCKETS: number;
    readonly MAX_LOOT_OBJECT_ITEMS: number;
    readonly INVALID_BANK_TAB_SLOT: number;
    readonly DEFAULT_ITEM_SAVE_VERSION: number;
    readonly CURRENT_ITEM_SAVE_VERSION: number;
    readonly DEFAULT_ARTIFACT_POWERS_VERSION: number;
    readonly CURRENT_ARTIFACT_POWERS_VERSION: number;
    readonly DEFAULT_RETENTION: number;
    readonly MAXIMUM_QUEST_ITEM_LOOT_PRIORITY_VALUES: number;
    readonly NUM_RAND_PROP_POINTS_CATEGORIES: number;
    readonly NUM_PROFESSION_PROP_POINTS_CATEGORIES: number;
    readonly CASTER_WEAPON_DAMAGE_REDUCTION_DIVISOR_WITH_FLAG: number;
    readonly CASTER_WEAPON_SPELL_POWER_MULT_WITH_FLAG: number;
    readonly CASTER_WEAPON_SPELL_HEALING_MULT_WITH_FLAG: number;
    readonly CASTER_WEAPON_SPELL_HEALING_DAMAGE_MULT_WITH_FLAG: number;
  };
  const ItemConsts_Mainline: {
    readonly HWM_SQUISH_ERA_PLAYER_DATA_ACCOUNT_ELEMENT_ID: number;
  };
  const LFGConstsExposed: {
    readonly GROUP_FINDER_MAX_ACTIVITY_CAPACITY: number;
  };
  const LFG_ROLEConstants: {
    readonly LFG_ROLE_NO_ROLE: Enum.LFGRole;
    readonly LFG_ROLE_ANY: Enum.LFGRole;
  };
  const LegacyConsts: {
    readonly LEGACY_REWARD_TRACK_FACTION_ID: number;
    readonly LEGACY_POINTS_TRAIT_CURRENCY_ID: number;
    readonly LEGACY_TREE_PROFESSIONS_ID: number;
    readonly LEGACY_TREE_ADVENTURE_ID: number;
    readonly LEGACY_TREE_PROGRESSION_ID: number;
    readonly LEGACY_TREE_ADVENTURE_TALENTED_NODE_ID: number;
    readonly LEGACY_DEFAULT_CATEGORY_WARRIOR: number;
    readonly LEGACY_DEFAULT_CATEGORY_PALADIN: number;
    readonly LEGACY_DEFAULT_CATEGORY_HUNTER: number;
    readonly LEGACY_DEFAULT_CATEGORY_ROGUE: number;
    readonly LEGACY_DEFAULT_CATEGORY_PRIEST: number;
    readonly LEGACY_DEFAULT_CATEGORY_SHAMAN: number;
    readonly LEGACY_DEFAULT_CATEGORY_MAGE: number;
    readonly LEGACY_DEFAULT_CATEGORY_WARLOCK: number;
    readonly LEGACY_DEFAULT_CATEGORY_DRUID: number;
  };
  const LevelConstsExposed_Camelot: {
    readonly MIN_RES_SICKNESS_LEVEL: number;
    readonly MIN_ACHIEVEMENT_LEVEL: number;
    readonly MIN_TALENT_LEVEL: number;
  };
  const LootConsts_Camelot: {
    readonly MasterLootQualityThreshold: number;
  };
  const LossOfControlConsts: {
    readonly LOSS_OF_CONTROL_ACTIVE_INDEX: number;
  };
  const MacroConsts: {
    readonly MAX_ACCOUNT_MACROS: number;
    readonly MAX_CHARACTER_MACROS: number;
  };
  const MajorFactionsConsts: {
    readonly WORLD_STATE_RENOWN_CAP_10_0: number;
    readonly WORLD_STATE_RAPID_RENOWN_CAP_10_0: number;
    readonly PVP_RANK_POINTS_FACTION_ID: number;
    readonly PLUNDERSTORM_MAJOR_FACTION_ID: number;
  };
  const MoneyFormattingConstants: {
    readonly GOLD_REWARD_THRESHOLD_TO_HIDE_COPPER: number;
  };
  const MountDynamicFlightConsts: {
    readonly TRAIT_SYSTEM_ID: number;
    readonly TREE_ID: number;
  };
  const PartyCountdownConstants: {
    readonly MaxCountdownSeconds: number;
  };
  const PetBattleConsts: {
    readonly SUMMON_RANDOM_FAVORITE_BATTLEPET_SPELL_ID: number;
  };
  const PetConsts_Camelot: {
    readonly PET_XP_LEVEL_MODIFIER: number;
    readonly NUM_PET_SLOTS_THAT_NEED_LEARNED_SPELL: number;
    readonly MAX_SUMMONABLE_HUNTER_PETS: number;
    readonly MAX_STABLE_SLOTS: number;
    readonly EXTRA_PET_STABLE_SLOT: number;
    readonly STABLED_PETS_FIRST_SLOT_INDEX: number;
    readonly NUM_PET_SLOTS_HUNTER: number;
    readonly MAX_NUM_PET_SLOTS: number;
    readonly DEFAULT_PET_PERSONALITY: number;
  };
  const ProfessionConsts: {
    readonly NUM_PRIMARY_PROFESSIONS: number;
    readonly CLASSIC_PROFESSION_PARENT_TIER_INDEX: number;
    readonly RUNEFORGING_SKILL_LINE_ID: number;
    readonly RUNEFORGING_ROOT_CATEGORY_ID: number;
    readonly MAX_CRAFTING_REAGENT_SLOTS: number;
    readonly CRAFTING_ORDER_CLAIM_DURATION: number;
    readonly PUBLIC_CRAFTING_ORDER_STALE_THRESHOLD: number;
    readonly CRAFTING_ORDER_ITEM_RETENTION: number;
    readonly CRAFTING_ORDER_CURRENCY_WALLET_ITEM_ID: number;
  };
  const PvpInfoConsts: {
    readonly MaxPlayersPerInstance: number;
    readonly MAX_PVP_LOCK_LIST_MAP: number;
  };
  const QuestInfoLuaConsts: {
    readonly QUEST_INFO_ELITE_ID: number;
    readonly QUEST_INFO_DUNGEON_ID: number;
    readonly QUEST_INFO_PVP_ID: number;
    readonly QUEST_INFO_RAID_ID: number;
  };
  const QuestLogConstsMainlineCamelot: {
    readonly MAXIMUM_NUM_QUESTS_LOG_CAN_ACCEPT: number;
  };
  const QuestWatchConsts: {
    readonly MAX_QUEST_WATCHES: number;
    readonly MAX_WORLD_QUEST_WATCHES_AUTOMATIC: number;
    readonly MAX_WORLD_QUEST_WATCHES_MANUAL: number;
  };
  const RaidMarkerConsts: {
    readonly MAX_RAID_TARGETS_USER: number;
    readonly MAX_RAID_TARGETS_RESTRICTED: number;
    readonly MAX_VALID_RAID_TARGETS: number;
    readonly MAX_RAID_MARKERS: number;
  };
  const RecentAlliesConsts: {
    readonly PIN_EXPIRATION_WARNING_DAYS: number;
  };
  const SpellBookSpellIDs: {
    readonly SPELL_ID_DISMISS_PET: number;
  };
  const SpellCooldownConsts: {
    readonly GLOBAL_RECOVERY_CATEGORY: number;
    readonly COMBAT_POTION_CATEGORY: number;
    readonly HEALTH_POTION_CATEGORY: number;
    readonly HEALTHSTONE_CATEGORY: number;
  };
  const TTSConstants: {
    readonly TTSRateMin: number;
    readonly TTSRateMax: number;
    readonly TTSRateDefault: number;
    readonly TTSVolumeMin: number;
    readonly TTSVolumeMax: number;
    readonly TTSVolumeDefault: number;
  };
  const TalentConsts: {
    readonly NumTalentColumns: number;
  };
  const TalentTierConstants: {
    readonly MAX_TALENT_TIERS: number;
  };
  const TieredEntranceConsts: {
    readonly TIERED_ENTRANCE_TIER_SCORE_VALUE_TIER_LEVEL: number;
    readonly TIERED_ENTRANCE_TIER_SCORE_VALUE_MAP_ID: number;
    readonly TIERED_ENTRANCE_TIER_SCORE_VALUE_PLAYER_CONDITION_ID: number;
    readonly TIERED_ENTRANCE_INFO_WORLD_TIER_DIFFICULTY_CHARACTER_ELEMENT_ID: number;
  };
  const TimerunningConsts: {
    readonly TIMERUNNING_SEASON_NONE: number;
    readonly TIMERUNNING_SEASON_PANDARIA: number;
    readonly TIMERUNNING_SEASON_LEGION: number;
    readonly TIMERUNNING_ITEM_CTR: number;
    readonly TIMERUNNING_LEGION_ARTIFACT_CTR: number;
  };
  const TraitConsts: {
    readonly MAX_COMBAT_TRAIT_CONFIGS: number;
    readonly COMMIT_COMBAT_TRAIT_CONFIG_CHANGES_SPELL_ID: number;
    readonly INSPECT_TRAIT_CONFIG_ID: number;
    readonly STARTER_BUILD_TRAIT_CONFIG_ID: number;
    readonly VIEW_TRAIT_CONFIG_ID: number;
  };
  const Transmog: {
    readonly NoTransmogID: number;
    readonly MainHandTransmogIsIndividualWeapon: number;
    readonly MainHandTransmogIsPairedWeapon: number;
  };
  const TransmogOutfitDataConsts: {
    readonly EQUIP_TRANSMOG_OUTFIT_MANUAL_SPELL_ID: number;
    readonly CLEAR_TRANSMOG_OUTFIT_MANUAL_SPELL_ID: number;
    readonly TRANSMOG_OUTFIT_SLOT_NONE: Enum.TransmogOutfitSlot;
  };
  const UICharacterClasses: {
    readonly Warrior: number;
    readonly Paladin: number;
    readonly Hunter: number;
    readonly Rogue: number;
    readonly Priest: number;
    readonly DeathKnight: number;
    readonly Shaman: number;
    readonly Mage: number;
    readonly Warlock: number;
    readonly Monk: number;
    readonly Druid: number;
    readonly DemonHunter: number;
    readonly Evoker: number;
  };
  const UnitAuraUIConstants: {
    readonly HIDDEN_GROUP_BUFF_LIST_SIZE: number;
    readonly GROUP_BUFF_VISUAL_ALERT_LIST_SIZE: number;
  };
  const UnitEventConstants: {
    readonly MAX_UNIT_TOKENS_IN_EVENT: number;
  };
  const UnitPowerSpellIDs: {
    readonly VOID_METAMORPHOSIS_SPELL_ID: number;
    readonly DARK_HEART_SPELL_ID: number;
    readonly SILENCE_THE_WHISPERS_SPELL_ID: number;
    readonly COLLAPSING_STAR_PASSIVE_SPELL_ID: number;
    readonly COLLAPSING_STAR_SPELL_ID: number;
  };
}
