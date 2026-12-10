// Core Empire Forge game engine (pure browser JS, GitHub Pages compatible).

// ============================================================================
// DATA DEFINITIONS
// ============================================================================
const BUILDINGS_DATA = {
  townhall:     { name: 'City Hall', desc: 'Administration & population center.', maxLevel: 10, baseCost: { gold: 500, wood: 200 }, costMult: 1.8, baseTime: 3, timeMult: 1.3, req: null, production: null, pop: 50, workers: 0, limit: 1 },
  oil_rig:      { name: 'Oil Rig', desc: 'Extracts Oil.', maxLevel: 10, baseCost: { gold: 80, wood: 20 }, costMult: 1.6, baseTime: 2, timeMult: 1.3, req: null, production: { oil: 20 }, pop: 10, workers: 5, limit: 5 },
  iron_mine:    { name: 'Iron Mine', desc: 'Extracts Iron.', maxLevel: 10, baseCost: { gold: 100, wood: 40 }, costMult: 1.6, baseTime: 2, timeMult: 1.3, req: null, production: { iron: 18 }, pop: 12, workers: 6, limit: 5 },
  coal_mine:    { name: 'Coal Mine', desc: 'Extracts Coal.', maxLevel: 10, baseCost: { gold: 100, wood: 30 }, costMult: 1.6, baseTime: 2, timeMult: 1.3, req: null, production: { coal: 18 }, pop: 12, workers: 6, limit: 5 },
  bauxite_mine: { name: 'Bauxite Mine', desc: 'Extracts Bauxite.', maxLevel: 10, baseCost: { gold: 120, wood: 50, iron: 20 }, costMult: 1.7, baseTime: 3, timeMult: 1.3, req: 'mining_tech', production: { bauxite: 14 }, pop: 12, workers: 6, limit: 4 },
  silica_pit:   { name: 'Silica Pit', desc: 'Extracts Silica.', maxLevel: 10, baseCost: { gold: 90, wood: 30 }, costMult: 1.6, baseTime: 2, timeMult: 1.3, req: null, production: { silica: 16 }, pop: 10, workers: 5, limit: 5 },
  lumberyard:   { name: 'Lumberyard', desc: 'Produces Wood.', maxLevel: 10, baseCost: { gold: 80, wood: 10 }, costMult: 1.6, baseTime: 2, timeMult: 1.3, req: null, production: { wood: 25 }, pop: 10, workers: 5, limit: 5 },
  refinery:     { name: 'Refinery', desc: 'Refines oil into gasoline.', maxLevel: 10, baseCost: { gold: 200, wood: 60, iron: 40 }, costMult: 1.6, baseTime: 4, timeMult: 1.25, req: 'refining_tech', production: null, pop: 18, workers: 10, limit: 3 },
  steel_mill:   { name: 'Steel Mill', desc: 'Smelts iron+coal into steel.', maxLevel: 10, baseCost: { gold: 220, wood: 60, iron: 60 }, costMult: 1.6, baseTime: 4, timeMult: 1.25, req: 'metallurgy', production: null, pop: 20, workers: 10, limit: 3 },
  glassworks:   { name: 'Glassworks', desc: 'Fuses silica into glass.', maxLevel: 10, baseCost: { gold: 180, wood: 50, iron: 30 }, costMult: 1.5, baseTime: 3, timeMult: 1.2, req: 'glass_tech', production: null, pop: 15, workers: 8, limit: 3 },
  alu_smelter:  { name: 'Aluminium Smelter', desc: 'Refines bauxite into aluminium.', maxLevel: 10, baseCost: { gold: 250, wood: 80, iron: 80 }, costMult: 1.7, baseTime: 5, timeMult: 1.3, req: 'alu_tech', production: null, pop: 20, workers: 10, limit: 3 },
  factory:      { name: 'Factory', desc: 'Manufactures Tanks & equipment.', maxLevel: 10, baseCost: { gold: 300, wood: 150, steel: 50 }, costMult: 1.7, baseTime: 5, timeMult: 1.3, req: 'factory_tech', production: null, pop: 25, workers: 12, limit: 4 },
  barracks:     { name: 'Barracks', desc: 'Trains Soldiers & land units.', maxLevel: 10, baseCost: { gold: 180, wood: 100, steel: 30 }, costMult: 1.5, baseTime: 3, timeMult: 1.2, req: 'barracks_tech', production: null, pop: 20, workers: 10, limit: 4 },
  hangar:       { name: 'Hangar', desc: 'Houses & trains Jets.', maxLevel: 10, baseCost: { gold: 350, wood: 120, steel: 80, aluminium: 40 }, costMult: 1.7, baseTime: 6, timeMult: 1.3, req: 'aviation_tech', production: null, pop: 22, workers: 11, limit: 3 },
  shipyard:     { name: 'Shipyard', desc: 'Builds & trains ships.', maxLevel: 10, baseCost: { gold: 400, wood: 200, steel: 100 }, costMult: 1.7, baseTime: 6, timeMult: 1.3, req: 'naval_tech', production: null, pop: 25, workers: 12, limit: 2 },
  launch_silo:  { name: 'Launch Silo', desc: 'Houses missile & nuke launchers.', maxLevel: 10, baseCost: { gold: 500, steel: 120, aluminium: 60 }, costMult: 1.8, baseTime: 7, timeMult: 1.3, req: 'rocket_tech', production: null, pop: 20, workers: 10, limit: 2 },
  intel_center: { name: 'Intel Center', desc: 'Trains Special Units, Spies & Thieves.', maxLevel: 10, baseCost: { gold: 300, wood: 80, glass: 40 }, costMult: 1.6, baseTime: 5, timeMult: 1.25, req: 'special_tech', production: null, pop: 18, workers: 9, limit: 2 },
  trade_hub:    { name: 'Trade Hub', desc: 'Allows trading with local traders.', maxLevel: 5, baseCost: { gold: 500, wood: 150, steel: 50 }, costMult: 1.8, baseTime: 4, timeMult: 1.3, req: 'trade_hub_tech', production: null, pop: 30, workers: 15, limit: 2 }
};

const TOWN_BUILDINGS_DATA = {
  airstrip:      { name: 'Airstrip', desc: 'Landing strip for jets. Lets cities land, refuel, redirect, and launch airstrikes.', maxLevel: 5, baseCost: { gold: 300, steel: 40, aluminium: 20 }, costMult: 1.65, baseTime: 3, timeMult: 1.3, req: 'town_airstrips', limit: 1 },
  fuel_depot:    { name: 'Fuel Depot', desc: 'Produces +5 Jet Fuel/turn locally at this town for stationed jets.', maxLevel: 5, baseCost: { gold: 220, steel: 30, oil: 50 }, costMult: 1.6, baseTime: 2, timeMult: 1.25, req: 'town_fueling', limit: 1 },
  outpost:       { name: 'Garrison Outpost', desc: 'Adds +120 Defense to the parent city and guards the province.', maxLevel: 5, baseCost: { gold: 200, wood: 60, steel: 20 }, costMult: 1.6, baseTime: 2, timeMult: 1.25, req: 'town_fortifications', limit: 2 },
  granary:       { name: 'Agricultural Estate', desc: 'Grows the province by adding +15 idle population/level to the parent city.', maxLevel: 5, baseCost: { gold: 120, wood: 50 }, costMult: 1.5, baseTime: 2, timeMult: 1.25, req: 'town_agriculture', limit: 2 },
  prospect_camp: { name: 'Prospecting Camp', desc: 'Extracts +8 Iron, +8 Coal, and +6 Oil/level per turn for the parent city.', maxLevel: 5, baseCost: { gold: 150, wood: 40, iron: 20 }, costMult: 1.6, baseTime: 2, timeMult: 1.25, req: 'town_extraction', limit: 2 },
  market_stall:  { name: 'Provincial Market', desc: 'Generates +45 Gold/level per turn for the parent city.', maxLevel: 5, baseCost: { gold: 180, wood: 60 }, costMult: 1.6, baseTime: 2, timeMult: 1.25, req: 'town_commerce', limit: 2 },
  watchtower:    { name: 'Radar Watchtower', desc: 'Reduces enemy Spy/Thief success and adds +5% Aviation strike bonus per level.', maxLevel: 5, baseCost: { gold: 240, glass: 20, steel: 25 }, costMult: 1.6, baseTime: 3, timeMult: 1.3, req: 'town_radar', limit: 1 },
  supply_relay:  { name: 'Logistics Relay', desc: 'Reduces parent city troop upkeep by 3%/level and provides +6 Wood/level.', maxLevel: 5, baseCost: { gold: 250, steel: 35, wood: 50 }, costMult: 1.65, baseTime: 3, timeMult: 1.3, req: 'town_logistics', limit: 1 }
};

const UNIT_BUILDING_MAP = {
  soldier: 'barracks', tank: 'factory', jet: 'hangar', ship: 'shipyard',
  carrier: 'shipyard', transport: 'shipyard', missile: 'launch_silo', nuke: 'launch_silo',
  special: 'intel_center', cargo_van: 'trade_hub', cargo_ship: 'trade_hub',
  cargo_plane: 'trade_hub', spy: 'intel_center', thief: 'intel_center'
};

const RESEARCH_DATA = {
  basic_construction: { cat: 'Infrastructure', name: 'Basic Construction', desc: 'Unlocks City Hall upgrades.', cost: 50, time: 1, reqBuilding: null },
  mining_tech:        { cat: 'Infrastructure', name: 'Mining', desc: 'Unlocks Bauxite Mine.', cost: 120, time: 2, reqBuilding: { building: 'iron_mine', level: 1 } },
  refining_tech:      { cat: 'Infrastructure', name: 'Refining', desc: 'Unlocks Refinery.', cost: 150, time: 2, reqBuilding: { building: 'oil_rig', level: 1 } },
  metallurgy:         { cat: 'Infrastructure', name: 'Metallurgy', desc: 'Unlocks Steel Mill.', cost: 180, time: 3, reqBuilding: { building: 'iron_mine', level: 2 } },
  glass_tech:         { cat: 'Infrastructure', name: 'Glassmaking', desc: 'Unlocks Glassworks.', cost: 150, time: 2, reqBuilding: { building: 'silica_pit', level: 1 } },
  alu_tech:           { cat: 'Infrastructure', name: 'Aluminium Smelting', desc: 'Unlocks Aluminium Smelter.', cost: 250, time: 3, reqBuilding: { building: 'bauxite_mine', level: 1 } },
  factory_tech:       { cat: 'Infrastructure', name: 'Industrial Manufacturing', desc: 'Unlocks Factory.', cost: 300, time: 4, reqBuilding: { building: 'steel_mill', level: 1 } },
  barracks_tech:      { cat: 'Infrastructure', name: 'Standing Army', desc: 'Unlocks Barracks.', cost: 200, time: 3, reqBuilding: { building: 'steel_mill', level: 1 } },
  land_unlock:        { cat: 'Land Forces', name: 'Land Forces Doctrine', desc: 'Unlocks Soldiers.', cost: 100, time: 2, reqBuilding: { building: 'barracks', level: 1 } },
  armor_tech:         { cat: 'Land Forces', name: 'Armored Warfare', desc: 'Unlocks Tanks.', cost: 300, time: 4, reqBuilding: { building: 'factory', level: 1 } },
  land_cmd_1:         { cat: 'Land Forces', name: 'Commander: Vanguard', desc: 'Unlocks Land slot 1.', cost: 250, time: 3, reqBuilding: { building: 'barracks', level: 2 } },
  land_cmd_2:         { cat: 'Land Forces', name: 'Commander: Iron Fist', desc: 'Unlocks Land slot 2.', cost: 500, time: 5, reqBuilding: { building: 'barracks', level: 5 } },
  land_cmd_3:         { cat: 'Land Forces', name: 'Commander: Blitz', desc: 'Unlocks Land slot 3.', cost: 900, time: 7, reqBuilding: { building: 'barracks', level: 8 } },
  land_upkeep:        { cat: 'Land Forces', name: 'Logistics Reform', desc: '-10% Land Upkeep.', cost: 800, time: 6, reqBuilding: { building: 'barracks', level: 4 } },
  land_cap:           { cat: 'Land Forces', name: 'Conscription Center', desc: '+50% Land unit cap.', cost: 600, time: 5, reqBuilding: { building: 'barracks', level: 3 } },
  aviation_tech:      { cat: 'Aviation Forces', name: 'Aviation', desc: 'Unlocks Hangar & Jets.', cost: 400, time: 5, reqBuilding: { building: 'factory', level: 2 } },
  aviation_cmd_1:     { cat: 'Aviation Forces', name: 'Commander: Skyhawk', desc: 'Unlocks Aviation slot 1.', cost: 400, time: 4, reqBuilding: { building: 'hangar', level: 2 } },
  aviation_cmd_2:     { cat: 'Aviation Forces', name: 'Commander: Talon', desc: 'Unlocks Aviation slot 2.', cost: 700, time: 6, reqBuilding: { building: 'hangar', level: 5 } },
  aviation_cmd_3:     { cat: 'Aviation Forces', name: 'Commander: Phantom', desc: 'Unlocks Aviation slot 3.', cost: 1100, time: 8, reqBuilding: { building: 'hangar', level: 8 } },
  aviation_upkeep:    { cat: 'Aviation Forces', name: 'Efficient Jet Engines', desc: '-10% Air Upkeep.', cost: 900, time: 7, reqBuilding: { building: 'hangar', level: 4 } },
  naval_tech:         { cat: 'Naval Forces', name: 'Naval Engineering', desc: 'Unlocks Shipyard & Ships.', cost: 450, time: 5, reqBuilding: { building: 'factory', level: 2 } },
  naval_cmd_1:        { cat: 'Naval Forces', name: 'Commander: Anchor', desc: 'Unlocks Naval slot 1.', cost: 450, time: 4, reqBuilding: { building: 'shipyard', level: 2 } },
  naval_cmd_2:        { cat: 'Naval Forces', name: 'Commander: Tide', desc: 'Unlocks Naval slot 2.', cost: 750, time: 6, reqBuilding: { building: 'shipyard', level: 5 } },
  naval_cmd_3:        { cat: 'Naval Forces', name: 'Commander: Leviathan', desc: 'Unlocks Naval slot 3.', cost: 1200, time: 8, reqBuilding: { building: 'shipyard', level: 8 } },
  naval_upkeep:       { cat: 'Naval Forces', name: 'Drydock Efficiency', desc: '-10% Naval Upkeep.', cost: 850, time: 6, reqBuilding: { building: 'shipyard', level: 4 } },
  carrier_tech:       { cat: 'Naval Forces', name: 'Aircraft Carriers', desc: 'Unlocks Aircraft Carriers.', cost: 2000, time: 12, reqBuilding: { building: 'shipyard', level: 6 } },
  transport_tech:     { cat: 'Naval Forces', name: 'Transport Ships', desc: 'Unlocks Transport Ships.', cost: 800, time: 7, reqBuilding: { building: 'shipyard', level: 3 } },
  rocket_tech:        { cat: 'Warhead Forces', name: 'Rocketry', desc: 'Unlocks Launch Silo & Missiles.', cost: 600, time: 6, reqBuilding: { building: 'factory', level: 3 } },
  nuclear_tech:       { cat: 'Warhead Forces', name: 'Nuclear Program', desc: 'Unlocks Nuclear Bombs.', cost: 1500, time: 10, reqBuilding: { building: 'launch_silo', level: 3 } },
  launcher_cmd_1:     { cat: 'Warhead Forces', name: 'Commander: Storm', desc: 'Unlocks Warhead slot 1.', cost: 600, time: 5, reqBuilding: { building: 'launch_silo', level: 2 } },
  launcher_cmd_2:     { cat: 'Warhead Forces', name: 'Commander: Comet', desc: 'Unlocks Warhead slot 2.', cost: 900, time: 7, reqBuilding: { building: 'launch_silo', level: 5 } },
  launcher_cmd_3:     { cat: 'Warhead Forces', name: 'Commander: Doomsday', desc: 'Unlocks Warhead slot 3.', cost: 1400, time: 9, reqBuilding: { building: 'launch_silo', level: 8 } },
  launcher_upkeep:    { cat: 'Warhead Forces', name: 'Automated Silos', desc: '-10% Warhead Upkeep.', cost: 1000, time: 8, reqBuilding: { building: 'launch_silo', level: 4 } },
  special_tech:       { cat: 'Special Forces', name: 'Special Operations', desc: 'Unlocks Intel Center, Special Units, Spies & Thieves.', cost: 500, time: 5, reqBuilding: { building: 'barracks', level: 3 } },
  special_upkeep:     { cat: 'Special Forces', name: 'Ghost Protocol', desc: '-15% Special Upkeep.', cost: 1100, time: 8, reqBuilding: { building: 'intel_center', level: 4 } },
  trade_hub_tech:     { cat: 'Trade', name: 'Trade Hubs', desc: 'Unlocks Trade Hub building.', cost: 400, time: 4, reqBuilding: { building: 'townhall', level: 3 } },
  cargo_vans:         { cat: 'Trade', name: 'Cargo Vans', desc: 'Unlocks Cargo Vans for land trade.', cost: 300, time: 3, reqBuilding: { building: 'trade_hub', level: 1 } },
  cargo_ships:        { cat: 'Trade', name: 'Cargo Ships', desc: 'Unlocks Cargo Ships for sea trade.', cost: 600, time: 5, reqBuilding: { building: 'trade_hub', level: 2 } },
  cargo_planes:       { cat: 'Trade', name: 'Cargo Planes', desc: 'Unlocks Cargo Planes for air trade.', cost: 900, time: 6, reqBuilding: { building: 'trade_hub', level: 3 } },
  trade_profit_1:     { cat: 'Trade', name: 'Trade Efficiency I', desc: '+10% Gold from trades.', cost: 500, time: 4, reqBuilding: { building: 'trade_hub', level: 2 } },
  trade_profit_2:     { cat: 'Trade', name: 'Trade Efficiency II', desc: '+20% Gold from trades.', cost: 1000, time: 7, reqBuilding: { building: 'trade_hub', level: 4 } },
  diplomacy:          { cat: 'Diplomacy', name: 'Diplomacy', desc: 'Diplomatic expertise.', cost: 500, time: 3, reqBuilding: null },
  trade_agreements:   { cat: 'Diplomacy', name: 'Trade Agreements', desc: '+10% resource production.', cost: 300, time: 3, reqBuilding: { building: 'townhall', level: 3 } },
  diplo_upkeep:       { cat: 'Diplomacy', name: 'Foreign Aid', desc: '-10% all Upkeep.', cost: 1200, time: 9, reqBuilding: { building: 'townhall', level: 5 } },
  town_agriculture:   { cat: 'Town Buildings', name: 'Provincial Agriculture', desc: 'Unlocks Agricultural Estate in province towns (+city population).', cost: 120, time: 2, reqBuilding: { building: 'townhall', level: 1 } },
  town_commerce:      { cat: 'Town Buildings', name: 'Rural Markets', desc: 'Unlocks Provincial Market in province towns (+gold/turn).', cost: 160, time: 2, reqBuilding: { building: 'townhall', level: 1 } },
  town_extraction:    { cat: 'Town Buildings', name: 'Provincial Prospecting', desc: 'Unlocks Prospecting Camp in province towns (+iron/coal/oil).', cost: 180, time: 3, reqBuilding: { building: 'iron_mine', level: 1 } },
  town_fortifications:{ cat: 'Town Buildings', name: 'Outpost Fortifications', desc: 'Unlocks Garrison Outpost in province towns (+city defense).', cost: 220, time: 3, reqBuilding: { building: 'townhall', level: 2 } },
  town_logistics:     { cat: 'Town Buildings', name: 'Provincial Logistics', desc: 'Unlocks Logistics Relay in province towns (-upkeep, +wood).', cost: 260, time: 3, reqBuilding: { building: 'townhall', level: 2 } },
  town_fueling:       { cat: 'Town Buildings', name: 'Forward Fueling', desc: 'Unlocks Fuel Depot in province towns (+local jet fuel).', cost: 300, time: 4, reqBuilding: { building: 'refinery', level: 1 } },
  town_airstrips:     { cat: 'Town Buildings', name: 'Forward Airstrips', desc: 'Unlocks Airstrip in province towns (land, refuel & redirect jets).', cost: 450, time: 5, reqBuilding: { building: 'hangar', level: 1 } },
  town_radar:         { cat: 'Town Buildings', name: 'Early Warning Radar', desc: 'Unlocks Radar Watchtower in province towns (anti-spy & air bonus).', cost: 380, time: 4, reqBuilding: { building: 'intel_center', level: 1 } }
};

const FORCES = {
  land:      { name: 'Land Forces', units: ['soldier', 'tank'], cmdResearches: ['land_cmd_1', 'land_cmd_2', 'land_cmd_3'], cmdBonus: [5, 10, 15] },
  aviation:  { name: 'Aviation Forces', units: ['jet'], cmdResearches: ['aviation_cmd_1', 'aviation_cmd_2', 'aviation_cmd_3'], cmdBonus: [5, 10, 15] },
  naval:     { name: 'Naval Forces', units: ['ship', 'carrier', 'transport'], cmdResearches: ['naval_cmd_1', 'naval_cmd_2', 'naval_cmd_3'], cmdBonus: [5, 10, 15] },
  launchers: { name: 'Warhead Forces', units: ['missile', 'nuke'], cmdResearches: ['launcher_cmd_1', 'launcher_cmd_2', 'launcher_cmd_3'], cmdBonus: [5, 10, 15] },
  special:   { name: 'Special Forces', units: ['special'], cmdResearches: [], cmdBonus: [0, 0, 0] }
};

const UNITS = {
  soldier:     { name: 'Soldiers', force: 'land', req: { rifle: 1, ammo: 2 }, ammo: { resource: 'ammo', per: 2 }, upkeep: 2, str: 10, time: 2, tech: 'land_unlock', cap: 50 },
  tank:        { name: 'Tanks', force: 'land', req: { steel: 4, ammunition: 2 }, ammo: { resource: 'ammunition', per: 4 }, upkeep: 8, str: 40, time: 4, tech: 'armor_tech', cap: 20 },
  jet:         { name: 'Fighter Jets', force: 'aviation', req: { aluminium: 5, jet_engine: 1 }, ammo: { resource: 'jet_fuel', per: 6 }, upkeep: 20, str: 80, time: 6, tech: 'aviation_tech', cap: 10 },
  ship:        { name: 'Warships', force: 'naval', req: { steel: 10, ship_hull: 1 }, ammo: { resource: 'naval_fuel', per: 8 }, upkeep: 18, str: 60, time: 6, tech: 'naval_tech', cap: 15 },
  carrier:     { name: 'Aircraft Carriers', force: 'naval', req: { steel: 30, aluminium: 10, ship_hull: 5 }, ammo: { resource: 'naval_fuel', per: 20 }, upkeep: 50, str: 100, time: 12, tech: 'carrier_tech', cap: 2 },
  transport:   { name: 'Transport Ships', force: 'naval', req: { steel: 15, ship_hull: 3 }, ammo: { resource: 'naval_fuel', per: 5 }, upkeep: 15, str: 10, time: 8, tech: 'transport_tech', cap: 5 },
  missile:     { name: 'Missiles', force: 'launchers', req: { steel: 3, missile_body: 1 }, ammo: { resource: 'rocket_fuel', per: 3 }, upkeep: 12, str: 70, time: 5, tech: 'rocket_tech', cap: 20 },
  nuke:        { name: 'Nuclear Bombs', force: 'launchers', req: { nuke_core: 1, missile_body: 2 }, ammo: { resource: 'rocket_fuel', per: 10 }, upkeep: 50, str: 500, time: 12, tech: 'nuclear_tech', cap: 2 },
  special:     { name: 'Special Units', force: 'special', req: { rifle: 2, glass: 1, ammo: 3 }, ammo: { resource: 'ammo', per: 3 }, upkeep: 10, str: 50, time: 5, tech: 'special_tech', cap: 10 },
  cargo_van:   { name: 'Cargo Vans', force: 'trade', req: { steel: 2 }, ammo: null, upkeep: 1, str: 0, time: 2, tech: 'cargo_vans', cap: 10 },
  cargo_ship:  { name: 'Cargo Ships', force: 'trade', req: { steel: 8, ship_hull: 1 }, ammo: null, upkeep: 5, str: 0, time: 4, tech: 'cargo_ships', cap: 5 },
  cargo_plane: { name: 'Cargo Planes', force: 'trade', req: { aluminium: 5, jet_engine: 1 }, ammo: null, upkeep: 8, str: 0, time: 5, tech: 'cargo_planes', cap: 3 },
  spy:         { name: 'Spies', force: 'diplo', req: { rifle: 1, glass: 1 }, ammo: null, upkeep: 3, str: 0, time: 2, tech: 'special_tech', cap: 10 },
  thief:       { name: 'Thieves', force: 'diplo', req: { rifle: 1, ammo: 1 }, ammo: null, upkeep: 4, str: 0, time: 3, tech: 'special_tech', cap: 10 }
};

const REFINE_RECIPES = {
  steel:      { name: 'Steel', cost: { iron: 2, coal: 2 }, time: 1, out: 1, req: 'steel_mill' },
  aluminium:  { name: 'Aluminium', cost: { bauxite: 3 }, time: 1, out: 1, req: 'alu_smelter' },
  glass:      { name: 'Glass', cost: { silica: 3 }, time: 1, out: 1, req: 'glassworks' },
  gasoline:   { name: 'Gasoline', cost: { oil: 3 }, time: 1, out: 1, req: 'refinery' },
  ammunition: { name: 'Ammunition', cost: { iron: 1, coal: 1 }, time: 1, out: 2, req: 'steel_mill' }
};

const MATERIAL_RECIPES = {
  rifle:        { name: 'Rifles', cost: { steel: 2, aluminium: 1 }, time: 2, out: 1, req: 'factory' },
  jet_engine:   { name: 'Jet Engines', cost: { aluminium: 4, steel: 2, glass: 1 }, time: 3, out: 1, req: 'factory' },
  ship_hull:    { name: 'Ship Hulls', cost: { steel: 8, aluminium: 2 }, time: 4, out: 1, req: 'shipyard' },
  missile_body: { name: 'Missile Bodies', cost: { steel: 3, aluminium: 2 }, time: 3, out: 1, req: 'launch_silo' },
  nuke_core:    { name: 'Nuclear Cores', cost: { steel: 5, aluminium: 3, glass: 2 }, time: 6, out: 1, req: 'launch_silo' }
};

const AMMO_RECIPES = {
  ammo:        { name: 'Ammo Crates', cost: { ammunition: 2, steel: 1 }, time: 1, out: 2, req: 'barracks' },
  jet_fuel:    { name: 'Jet Fuel', cost: { gasoline: 3, oil: 2 }, time: 1, out: 1, req: 'hangar' },
  naval_fuel:  { name: 'Naval Fuel', cost: { gasoline: 2, oil: 1 }, time: 1, out: 1, req: 'shipyard' },
  rocket_fuel: { name: 'Rocket Fuel', cost: { gasoline: 4, ammunition: 2 }, time: 2, out: 1, req: 'launch_silo' }
};

const ALL_RECIPES = Object.assign({}, REFINE_RECIPES, MATERIAL_RECIPES, AMMO_RECIPES);

const TRADE_OFFERS = [
  { amt: 2000, costRes: 'steel', costAmt: 50, vec: 'cargo_van' },
  { amt: 5000, costRes: 'aluminium', costAmt: 80, vec: 'cargo_ship' },
  { amt: 10000, costRes: 'jet_engine', costAmt: 10, vec: 'cargo_plane' }
];

const RELATIONS = {
  confederation: { name: 'Confederation', color: '#22c55e', rank: 5, attackable: false, military: true, desc: 'Full partner. Auto-joins wars. Cannot be attacked.' },
  mmdap:         { name: 'MMDAP', color: '#14b8a6', rank: 4, attackable: false, military: true, desc: 'Mutual Military & Diplomatic Action Pact.' },
  mmap:          { name: 'MMAP', color: '#16a34a', rank: 3, attackable: false, military: true, desc: 'Mutual Military Action Pact. If either is attacked, the other auto-declares war on the aggressor.' },
  mdap:          { name: 'MDAP', color: '#0ea5e9', rank: 2, attackable: false, military: false, desc: 'Mutual Diplomatic Action Pact. Diplomatic support only.' },
  nap:           { name: 'NAP', color: '#3b82f6', rank: 1, attackable: true, military: false, desc: 'Non-Aggression Pact. Attacking breaks it and drops to War.' },
  war:           { name: 'War', color: '#ef4444', rank: 0, attackable: true, military: false, desc: 'Open war. Attack freely.' },
  none:          { name: 'None', color: '#9ca3af', rank: -1, attackable: true, military: false, desc: 'No standing relation.' }
};

// ============================================================================
// NON-BLOCKING NOTIFICATIONS & MODALS (no window.alert/confirm/prompt)
// ============================================================================
function showToast(msg, type = 'gold') {
  const box = document.getElementById('toast-container');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast ' + (type || 'gold');
  el.textContent = String(msg);
  box.appendChild(el);
  setTimeout(() => { el.remove(); }, 4200);
}

function gameWarn(msg) {
  addLog(msg, 'red');
  showToast(msg, 'red');
}

function askConfirm(msg, title = 'Confirm Action') {
  return new Promise(resolve => {
    const ov = document.getElementById('confirm-modal');
    const titleEl = document.getElementById('confirm-modal-title');
    const msgEl = document.getElementById('confirm-modal-msg');
    const okBtn = document.getElementById('confirm-ok');
    const cancelBtn = document.getElementById('confirm-cancel');
    const closeBtn = document.getElementById('confirm-close');
    if (!ov || !okBtn || !cancelBtn) { resolve(false); return; }

    titleEl.textContent = title;
    msgEl.textContent = msg;
    ov.classList.add('active');

    const cleanup = ans => {
      ov.classList.remove('active');
      okBtn.onclick = null;
      cancelBtn.onclick = null;
      closeBtn.onclick = null;
      document.removeEventListener('keydown', onKey);
      resolve(ans);
    };
    const onKey = e => {
      if (e.key === 'Escape') cleanup(false);
      else if (e.key === 'Enter') cleanup(true);
    };
    okBtn.onclick = () => cleanup(true);
    cancelBtn.onclick = () => cleanup(false);
    closeBtn.onclick = () => cleanup(false);
    document.addEventListener('keydown', onKey);
    okBtn.focus();
  });
}

function askName(title, def) {
  return new Promise(res => {
    const o = document.createElement('div');
    o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:2000;display:flex;align-items:center;justify-content:center;padding:12px;';
    o.innerHTML = `<div style="background:#1a1a1a;border:1px solid #eab308;padding:16px;width:340px;max-width:92vw;display:flex;flex-direction:column;gap:10px;">
      <div>${esc(title)}</div>
      <input id="ask-in" maxlength="500" style="padding:8px;background:#000;color:#fff;border:1px solid #555;">
      <div style="display:flex;justify-content:flex-end;gap:6px;">
        <button class="btn" id="ask-no">Cancel</button>
        <button class="btn primary" id="ask-ok">OK</button>
      </div>
    </div>`;
    document.body.appendChild(o);
    const i = o.querySelector('#ask-in');
    i.value = def || '';
    i.focus();
    i.select();
    const done = v => { o.remove(); res(v); };
    o.querySelector('#ask-ok').onclick = () => done(i.value.trim());
    o.querySelector('#ask-no').onclick = () => done(null);
    i.onkeydown = e => {
      if (e.key === 'Enter') done(i.value.trim());
      if (e.key === 'Escape') done(null);
    };
  });
}

// ============================================================================
// MULTIPLAYER STATE & PROVINCE HELPERS
// ============================================================================
const TERR_R = 3;
const MAX_PROVINCE_TOWNS = 4;
const INIT_PROVINCE_TOWNS = 3;
const TOWN_NAMES = [
  'Oakvale', 'Ironbridge', 'Redford', 'Ashford', 'Stonebrook', 'Westport', 'Greymill', 'Highfield',
  'Fairhaven', 'Coldwater', 'Pinecrest', 'Briarwood', 'Northwatch', 'Silverbrook', 'Millbrook', 'Crossroads'
];

let townIdCounter = 1;
let flightIdCounter = 1;
let nextRoleId = 4;
let editingRoleId = null;
let proposalIdCounter = 1;

const state = {
  turn: 1,
  activeCityIndex: 0,
  activeTownId: null,
  playerUserId: null,
  playerAllianceId: null,
  playerMemberName: '',
  playerRoles: [],
  playerColor: '#eab308',
  alliances: {},
  cities: [],
  otherCities: [],
  proposals: { outgoing: [], incoming: [] },
  incomingAllianceInvites: [],
  logs: [],
  prodTab: 'refine',
  milTab: 'overview',
  tradeTab: 'hubs',
  researchSubTab: 'overview',
  atk: { target: null, force: 'land', mode: 'attack' },
  allianceTab: 'overview',
  mapTab: 'area',
  mapView: { zoom: 1, panX: 0, panY: 0, initialized: false },
  mapNat: { w: REF_W * 2, h: REF_H * 2 },
  showDots: true,
  noUpkeep: false,
  lastReport: null,
  occupations: [],
  airFlights: []
};

const allCities = () => [...state.cities, ...state.otherCities];
const cityAt = (x, y) => allCities().find(c => c.x === x && c.y === y);
const takenSet = () => new Set(allCities().map(c => c.x + ',' + c.y));
const cheb = (a, x, y) => Math.max(Math.abs(a.x - x), Math.abs(a.y - y));
const worldCitiesSafe = () => { try { return allCities(); } catch (_) { return []; } };

function overlapClaim(a, b) {
  let best = Infinity;
  for (const t of (a.towns || [])) {
    if (cheb(b, t.x, t.y) <= TERR_R) best = Math.min(best, t.est || a.foundedAt || 0);
  }
  return best;
}

function overlapWinner(a, b) {
  const ta = overlapClaim(a, b);
  const tb = overlapClaim(b, a);
  if (ta !== Infinity || tb !== Infinity) {
    if (ta === tb) return ((a.foundedAt || 0) !== (b.foundedAt || 0)) ? ((a.foundedAt || 0) < (b.foundedAt || 0) ? a : b) : (a.id < b.id ? a : b);
    return ta < tb ? a : b;
  }
  if ((a.foundedAt || 0) !== (b.foundedAt || 0)) return (a.foundedAt || 0) < (b.foundedAt || 0) ? a : b;
  return a.id < b.id ? a : b;
}

function provinceOwner(x, y) {
  const cands = allCities().filter(c => cheb(c, x, y) <= TERR_R);
  if (!cands.length) return null;
  return cands.reduce((best, c) => overlapWinner(best, c));
}

function canEstablishAt(city, x, y) {
  if (cheb(city, x, y) > TERR_R) return 'That square is outside this province.';
  if (terrainAt(x, y) !== 'land') return 'Towns can only be built on land.';
  if (cityAt(x, y) || subTownAt(x, y)) return 'That square is already occupied.';
  for (const o of allCities()) {
    if (o.id !== city.id && cheb(o, x, y) <= TERR_R && overlapWinner(city, o) === o) {
      return `That square belongs to ${o.name} Province, which got a town there first.`;
    }
  }
  return '';
}

const territoryOwner = provinceOwner;
const provinceName = c => c.name + ' Province';
const allSubTowns = () => allCities().flatMap(c => c.towns || []);
const subTownAt = (x, y) => allSubTowns().find(t => t.x === x && t.y === y);
const subTownById = id => allSubTowns().find(t => t.id === id);
const townParentCity = t => allCities().find(c => c.id === t.cityId);

function createSubTown(city, name, x, y) {
  return {
    id: 'tw_' + (townIdCounter++) + '_' + Math.random().toString(36).slice(2, 5),
    cityId: city.id,
    name,
    x,
    y,
    est: Date.now(),
    plots: Array(7).fill(null),
    constructionQueue: [],
    jets: 0,
    jetFuel: 0,
    wingFuel: 0
  };
}

function spawnProvinceTowns(city, count) {
  const candidates = [];
  for (let dx = -TERR_R; dx <= TERR_R; dx++) {
    for (let dy = -TERR_R; dy <= TERR_R; dy++) {
      if (!dx && !dy) continue;
      const x = city.x + dx;
      const y = city.y + dy;
      if (!inGrid(x, y) || LAND[idx(x, y)] !== 1 || RIVER[idx(x, y)]) continue;
      if (worldCitiesSafe().some(o => o !== city && cheb(o, x, y) <= TERR_R)) continue;
      if (cityAt(x, y) || subTownAt(x, y)) continue;
      candidates.push({ x, y, d: Math.abs(dx) + Math.abs(dy) });
    }
  }
  candidates.sort((a, b) => b.d - a.d);
  for (const cand of candidates) {
    if (city.towns.length >= count) break;
    if (city.towns.some(t => Math.abs(t.x - cand.x) <= 1 && Math.abs(t.y - cand.y) <= 1)) continue;
    const nm = TOWN_NAMES[(townIdCounter + city.towns.length * 3) % TOWN_NAMES.length];
    city.towns.push(createSubTown(city, nm, cand.x, cand.y));
  }
}

function makeTown(id, name, x, y, isPlayer, allianceId, foundedAt) {
  const cmd = () => ({ name: 'Unnamed' });
  const troops = {};
  Object.keys(UNITS).forEach(k => { troops[k] = { count: 0, prod: 0 }; });
  const c = {
    id, name, x, y, isPlayer, allianceId,
    isCoastal: isCoastalCell(x, y),
    taxRate: 30,
    foundedAt: foundedAt || Date.now(),
    resources: { gold: 15000, oil: 1000, iron: 1000, coal: 1000, bauxite: 500, silica: 500, wood: 2000 },
    inventory: { steel: 0, aluminium: 0, glass: 0, gasoline: 0, ammunition: 0, rifle: 0, jet_engine: 0, ship_hull: 0, missile_body: 0, nuke_core: 0, ammo: 0, jet_fuel: 0, naval_fuel: 0, rocket_fuel: 0 },
    plots: Array(30).fill(null).map((_, i) => (i === 0 ? { type: 'townhall', level: 1 } : null)),
    towns: [],
    troops,
    commanders: { land: [cmd(), cmd(), cmd()], aviation: [cmd(), cmd(), cmd()], naval: [cmd(), cmd(), cmd()], launchers: [cmd(), cmd(), cmd()], special: [] },
    research: {}, researchQueue: [], constructionQueue: [], productionQueue: [], trainingQueue: []
  };
  spawnProvinceTowns(c, INIT_PROVINCE_TOWNS);
  return c;
}

function getAlliance(aid) {
  return state.alliances[aid] || {
    id: aid || 'ind',
    name: 'Independent',
    ticker: 'IND',
    color: '#9ca3af',
    isPlayer: false,
    desc: '',
    diplomacy: {},
    members: [],
    roles: [],
    memberRoles: {}
  };
}

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cityTag = c => (c.allianceId ? getAlliance(c.allianceId).ticker : 'IND');
const cityOwnerLabel = c => (c.allianceId ? `${getAlliance(c.allianceId).name} [${getAlliance(c.allianceId).ticker}]` : `${c.ownerName || 'Independent'} [No Alliance]`);
function activeCity() { return state.cities[state.activeCityIndex]; }
function cityById(id) { return state.cities.find(c => c.id === id); }
function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.remove('active'); }
function addLog(msg, type = '') {
  state.logs.push({ turn: state.turn, msg, type });
  if (state.logs.length > 150) state.logs.shift();
  renderLogs();
}
function pool(city, res) { return city.resources[res] !== undefined ? city.resources : city.inventory; }
function canPay(city, cost, mult = 1) { return Object.entries(cost).every(([r, a]) => (pool(city, r)[r] || 0) >= a * mult); }
function pay(city, cost, mult = 1) { for (const [r, a] of Object.entries(cost)) pool(city, r)[r] -= a * mult; }
function isAppointed(s) { return !!(s && s.name && s.name !== 'Unnamed'); }
function hasBuilt(city, type) { return city.plots.some(p => p && p.type === type && p.level > 0); }
function hasBuilding(city, req) { if (!req) return true; return city.plots.some(p => p && p.type === req.building && p.level >= req.level); }
function researched(city, k) { return !!(city.research && city.research[k] && city.research[k].completed); }

function showView(id) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.target === id));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === id));
  if (id === 'view-map') renderMap();
}

function townBuildingLevelSum(city, type) {
  let sum = 0;
  (city.towns || []).forEach(t => (t.plots || []).forEach(p => { if (p && p.type === type && p.level > 0) sum += p.level; }));
  return sum;
}

function townPopulation(city) {
  let pop = 0, workers = 0;
  city.plots.forEach(p => {
    if (!p) return;
    const b = BUILDINGS_DATA[p.type];
    pop += (b.pop || 0) * p.level;
    workers += (b.workers || 0) * p.level;
  });
  pop += townBuildingLevelSum(city, 'granary') * 15;
  return { total: pop, workers: Math.min(workers, pop), idle: Math.max(0, pop - workers) };
}

function townBaseProduction(city) {
  const prod = { oil: 0, iron: 0, coal: 0, bauxite: 0, silica: 0, wood: 0 };
  city.plots.forEach(p => {
    if (!p) return;
    const b = BUILDINGS_DATA[p.type];
    if (!b.production) return;
    for (const [r, a] of Object.entries(b.production)) prod[r] += a * p.level;
  });
  const pc = townBuildingLevelSum(city, 'prospect_camp');
  if (pc) { prod.iron += pc * 8; prod.coal += pc * 8; prod.oil += pc * 6; }
  const sr = townBuildingLevelSum(city, 'supply_relay');
  if (sr) prod.wood += sr * 6;
  if (researched(city, 'trade_agreements')) for (const r in prod) prod[r] = Math.floor(prod[r] * 1.1);
  return prod;
}

function townProduction(city) {
  const base = townBaseProduction(city);
  const pop = townPopulation(city);
  const tax = city.taxRate / 100;
  const m = 1 - tax;
  const marketGold = townBuildingLevelSum(city, 'market_stall') * 45;
  const out = { gold: Math.floor(pop.idle * 2 * tax * 2) + marketGold };
  for (const r in base) out[r] = Math.floor(base[r] * m);
  return out;
}

function townUpkeep(city) {
  if (state.noUpkeep) return { final: 0, reduction: 0 };
  let base = 0;
  for (const k in city.troops) {
    let up = UNITS[k].upkeep;
    const f = UNITS[k].force;
    if (f === 'land' && researched(city, 'land_upkeep')) up *= 0.9;
    if (f === 'aviation' && researched(city, 'aviation_upkeep')) up *= 0.9;
    if (f === 'naval' && researched(city, 'naval_upkeep')) up *= 0.9;
    if (f === 'launchers' && researched(city, 'launcher_upkeep')) up *= 0.9;
    if (f === 'special' && researched(city, 'special_upkeep')) up *= 0.85;
    if (researched(city, 'diplo_upkeep')) up *= 0.9;
    base += city.troops[k].count * up;
  }
  const bCount = city.plots.filter(p => p && p.type === 'barracks' && p.level > 0).length;
  let red = 0;
  for (let i = 0; i < bCount; i++) red += 0.05 / Math.pow(4, i);
  red += townBuildingLevelSum(city, 'supply_relay') * 0.03;
  red = Math.min(red, 0.8);
  return { final: Math.max(0, Math.floor(base * (1 - red))), reduction: Math.floor(red * 100) };
}

function getTownBuildingCost(key, level) {
  const b = TOWN_BUILDINGS_DATA[key], m = Math.pow(b.costMult, level - 1), c = {};
  for (const [r, base] of Object.entries(b.baseCost)) c[r] = Math.floor(base * m);
  return c;
}
function getTownBuildingTime(key, level) {
  const b = TOWN_BUILDINGS_DATA[key];
  return level === 1 ? b.baseTime : Math.floor(b.baseTime * Math.pow(b.timeMult, level - 1));
}
function townAirstripCap(town) {
  let lv = 0;
  (town.plots || []).forEach(p => { if (p && p.type === 'airstrip' && p.level > 0) lv += p.level; });
  return lv * 5;
}
function townWatchtowerBonus(town) {
  let lv = 0;
  (town.plots || []).forEach(p => { if (p && p.type === 'watchtower' && p.level > 0) lv += p.level; });
  return lv * 5;
}
function getBuildingCost(key, level) {
  const b = BUILDINGS_DATA[key], m = Math.pow(b.costMult, level - 1), c = {};
  for (const [r, base] of Object.entries(b.baseCost)) c[r] = Math.floor(base * m);
  return c;
}
function getBuildingTime(key, level) {
  const b = BUILDINGS_DATA[key];
  return level === 1 ? b.baseTime : Math.floor(b.baseTime * Math.pow(b.timeMult, level - 1));
}
function formatCost(cost) {
  const p = [];
  if (cost.gold) p.push(cost.gold + 'g');
  for (const r of ['oil', 'iron', 'coal', 'bauxite', 'silica', 'wood', 'steel', 'aluminium', 'glass']) {
    if (cost[r]) p.push(cost[r] + ' ' + r);
  }
  return p.join(', ') || 'Free';
}
function forceBonus(city, fk) {
  let bonus = 0;
  FORCES[fk].cmdResearches.forEach((rid, i) => {
    if (researched(city, rid) && isAppointed(city.commanders[fk][i])) bonus += FORCES[fk].cmdBonus[i];
  });
  return bonus;
}
function getUnitProductionCap(city, unitKey) {
  const unit = UNITS[unitKey], bt = UNIT_BUILDING_MAP[unitKey];
  let total = 0, count = 0;
  city.plots.forEach(p => { if (p && p.type === bt && p.level > 0) { total += p.level; count++; } });
  if (!count) return 0;
  let cap = Math.min(total, unit.cap * count);
  if (unit.force === 'land' && researched(city, 'land_cap')) cap = Math.floor(cap * 1.5);
  return cap;
}

// ============================================================================
// PERMISSIONS & DIPLOMACY
// ============================================================================
function hasPerm(perm) {
  if (!state.playerAllianceId || !state.alliances[state.playerAllianceId]) return false;
  const a = getAlliance(state.playerAllianceId);
  if (!a.roles || !a.roles.length) return true;
  return a.roles.some(r => state.playerRoles.includes(r.id) && r.perms && r.perms[perm]);
}
function relationBetween(a, b) {
  if (!a || !b) return 'none';
  if (a === b) return 'confederation';
  const x = state.alliances[a];
  return (x && x.diplomacy && x.diplomacy[b]) || 'none';
}
function isAttackable(aid) { return RELATIONS[relationBetween(state.playerAllianceId, aid)].attackable; }

async function requestRelation(target, rel) {
  const me = state.playerAllianceId;
  if (!me) return showToast('Create or join an alliance first.', 'red');
  const current = relationBetween(me, target);
  const T = getAlliance(target).ticker;
  if (!hasPerm('diplo')) { showToast("You don't have permission to conduct diplomacy.", 'red'); return renderAll(); }
  if (rel === current) return;
  if (rel === 'war') {
    if (!(await askConfirm(`Declare WAR on [${T}]? This triggers any pacts they have.`, 'Declare War'))) return renderAll();
    declareWarBetween(me, target);
    return renderAll();
  }
  if (rel === 'none') {
    if (!(await askConfirm(`Drop all relations with [${T}]?`, 'End Relations'))) return renderAll();
    getAlliance(me).diplomacy[target] = 'none';
    getAlliance(target).diplomacy[me] = 'none';
    window.MP?.diplomacyAction('set_diplomacy', { target_id: target, rel: 'none', event_kind: 'diplomacy_update' });
    addLog(`[${getAlliance(me).ticker}] drops relations with [${T}] to None.`, 'gold');
    return renderAll();
  }
  if (state.proposals.outgoing.some(p => p.target === target)) {
    showToast('You already have a pending proposal to that alliance.', 'red');
    return renderAll();
  }
  if (!(await askConfirm(`Send a proposal for ${RELATIONS[rel].name} to [${T}]? They must accept.`, 'Send Proposal'))) return renderAll();
  const proposal = { id: 'p_' + (proposalIdCounter++) + '_' + Date.now().toString(36), from: me, target, rel, fromMember: state.playerMemberName, turn: state.turn };
  state.proposals.outgoing.push(proposal);
  addLog(`[${getAlliance(me).ticker}] proposes ${RELATIONS[rel].name} to [${T}].`, 'gold');
  window.MP?.diplomacyAction('send_proposal', { id: proposal.id, from: me, target_id: target, rel });
  renderAll();
}

async function sendTreaty(target) {
  const me = state.playerAllianceId;
  if (!me) return showToast('Create or join an alliance first.', 'red');
  const sel = document.getElementById('treaty-sel-' + target);
  const rel = sel && sel.value;
  const T = getAlliance(target).ticker;
  if (!hasPerm('diplo')) return showToast("You don't have permission to conduct diplomacy.", 'red');
  if (!rel || rel === relationBetween(me, target)) return;
  if (rel === 'none') {
    if (!(await askConfirm(`Drop all relations with [${T}]?`, 'End Relations'))) return;
    getAlliance(me).diplomacy[target] = 'none';
    getAlliance(target).diplomacy[me] = 'none';
    window.MP?.diplomacyAction('set_diplomacy', { target_id: target, rel: 'none', event_kind: 'diplomacy_update' });
    addLog(`[${getAlliance(me).ticker}] drops relations with [${T}] to None.`, 'gold');
    return renderAll();
  }
  if (state.proposals.outgoing.some(p => p.target === target)) return showToast('You already have a pending offer to that alliance.', 'red');
  if (!(await askConfirm(`Send a treaty offer for ${RELATIONS[rel].name} to [${T}]? It only takes effect if they accept.`, 'Send Treaty Offer'))) return;
  const proposal = { id: 'p_' + (proposalIdCounter++) + '_' + Date.now().toString(36), from: me, target, rel, fromMember: state.playerMemberName, turn: state.turn };
  state.proposals.outgoing.push(proposal);
  addLog(`[${getAlliance(me).ticker}] sends a ${RELATIONS[rel].name} treaty offer to [${T}].`, 'gold');
  window.MP?.diplomacyAction('send_proposal', { id: proposal.id, from: me, target_id: target, rel });
  renderAll();
}

async function declareWarOn(target) {
  const me = state.playerAllianceId;
  if (!me || !state.alliances[target]) return;
  const T = state.alliances[target].ticker;
  if (!hasPerm('diplo')) return showToast("You don't have permission to conduct diplomacy.", 'red');
  if (relationBetween(me, target) === 'war') return;
  if (!(await askConfirm(`Declare WAR on [${T}]? No acceptance needed. This triggers any pacts they have.`, 'Declare War'))) return;
  declareWarBetween(me, target);
  renderAll();
}

function checkCascadeForNewPact(a, b) {
  [[a, b], [b, a]].forEach(([x, y]) => {
    const ax = state.alliances[x], ay = state.alliances[y];
    if (!ax || !ay) return;
    for (const other of Object.keys(ax.diplomacy || {})) {
      if (ax.diplomacy[other] === 'war' && other !== y && relationBetween(y, other) !== 'war') {
        addLog(`[${ay.ticker}] inherits war with [${getAlliance(other).ticker}] via pact!`, 'red');
        ay.diplomacy[other] = 'war';
        if (state.alliances[other]) state.alliances[other].diplomacy[y] = 'war';
      }
    }
  });
}

function acceptProposal(id) {
  const p = state.proposals.incoming.find(x => x.id === id);
  if (!p) return;
  if (!hasPerm('diplo')) return showToast('No permission.', 'red');
  state.proposals.incoming = state.proposals.incoming.filter(x => x.id !== id);
  getAlliance(p.from).diplomacy[p.target] = p.rel;
  getAlliance(p.target).diplomacy[p.from] = p.rel;
  window.MP?.diplomacyAction('respond_proposal', { id: p.id, from: p.from, target_id: p.target, rel: p.rel, accepted: true });
  addLog(`Accepted ${RELATIONS[p.rel].name} from [${getAlliance(p.from).ticker}].`, 'green');
  if (RELATIONS[p.rel].military) checkCascadeForNewPact(p.from, p.target);
  renderAll();
}

function rejectProposal(id) {
  const p = state.proposals.incoming.find(x => x.id === id);
  if (!p) return;
  if (!hasPerm('diplo')) return showToast('No permission.', 'red');
  state.proposals.incoming = state.proposals.incoming.filter(x => x.id !== id);
  window.MP?.diplomacyAction('respond_proposal', { id: p.id, from: p.from, target_id: p.target, rel: p.rel, accepted: false });
  addLog(`Rejected ${RELATIONS[p.rel].name} from [${getAlliance(p.from).ticker}].`, 'red');
  renderAll();
}

function triggerMMAP(aggressor, victim, seen = new Set()) {
  seen.add(victim);
  for (const aid in state.alliances) {
    if (aid === aggressor || aid === victim || seen.has(aid)) continue;
    const rel = relationBetween(aid, victim);
    if (rel === 'mmap' || rel === 'mmdap' || rel === 'confederation') {
      if (relationBetween(aid, aggressor) === 'war') continue;
      state.alliances[aid].diplomacy[aggressor] = 'war';
      if (state.alliances[aggressor]) state.alliances[aggressor].diplomacy[aid] = 'war';
      addLog(`[${state.alliances[aid].ticker}] invokes ${RELATIONS[rel].name} against [${getAlliance(aggressor).ticker}]!`, 'red');
      triggerMMAP(aggressor, aid, seen);
    }
  }
}

function declareWarBetween(a, b) {
  if (!a || !b) return;
  getAlliance(a).diplomacy[b] = 'war';
  getAlliance(b).diplomacy[a] = 'war';
  state.proposals.outgoing = state.proposals.outgoing.filter(p => !((p.from === a && p.target === b) || (p.from === b && p.target === a)));
  state.proposals.incoming = state.proposals.incoming.filter(p => !((p.from === a && p.target === b) || (p.from === b && p.target === a)));
  if (a === state.playerAllianceId) {
    window.MP?.diplomacyAction('set_diplomacy', { target_id: b, rel: 'war', event_kind: 'diplomacy_update' });
  }
  addLog(`[${getAlliance(a).ticker}] declares war on [${getAlliance(b).ticker}]!`, 'red');
  triggerMMAP(a, b);
}

// ============================================================================
// RENDERING
// ============================================================================
function renderTopBar() {
  const city = activeCity();
  document.getElementById('turn-val').textContent = state.turn;
  if (!city) return;
  const prod = townProduction(city), up = townUpkeep(city);
  document.getElementById('res-gold').textContent = Math.floor(city.resources.gold);
  const R = ['oil', 'iron', 'coal', 'bauxite', 'silica', 'wood'];
  R.forEach(r => { document.getElementById('res-' + r).textContent = Math.floor(city.resources[r]); });
  document.getElementById('res-upkeep').textContent = up.final + 'g';
  const setRate = (id, v) => {
    const e = document.getElementById(id);
    e.textContent = (v >= 0 ? '+' : '') + v;
    e.classList.toggle('neg', v < 0);
  };
  setRate('res-gold-rate', prod.gold - up.final);
  R.forEach(r => setRate('res-' + r + '-rate', prod[r]));
  document.getElementById('tax-val').textContent = city.taxRate;
  const tw = taxWait(city);
  document.getElementById('tax-cd').textContent = tw ? `(${tw}t)` : '';
  document.querySelectorAll('#tax-btns button').forEach(b => { b.disabled = tw > 0; });
}

function renderCities() {
  const city = activeCity();
  const tabs = document.getElementById('city-selector');
  if (!city) {
    tabs.innerHTML = '<div class="text-muted">Sign in to spawn your capital onto the shared world map.</div>';
    document.getElementById('active-city-header').innerHTML = '';
    document.getElementById('city-warning').innerHTML = '';
    document.getElementById('plots-container').innerHTML = '';
    document.getElementById('province-container').innerHTML = '';
    return;
  }
  tabs.innerHTML = '';
  state.cities.forEach((c, i) => {
    const div = document.createElement('div');
    div.className = 'list-item';
    div.style.padding = '4px 10px';
    div.style.cursor = 'pointer';
    if (i === state.activeCityIndex) div.style.borderColor = '#eab308';
    div.innerHTML = `<strong>${esc(c.name)}</strong> <span style="color:#9ca3af;margin-left:10px;" class="rename">[Edit]</span>`;
    div.querySelector('.rename').onclick = e => { e.stopPropagation(); renameCity(i); };
    div.onclick = () => { state.activeCityIndex = i; renderAll(); };
    tabs.appendChild(div);
  });

  const pop = townPopulation(city), prod = townProduction(city), up = townUpkeep(city), net = prod.gold - up.final;
  document.getElementById('active-city-header').innerHTML = `
    <div style="background:#222;padding:8px;border:1px solid #444;">
      <div class="flex-between">
        <div><strong style="color:#eab308;">${esc(city.name)}</strong> <span class="text-muted">(${city.x}, ${city.y})</span> <span class="text-gold">(${cityTerrainLabel(city)})</span></div>
        <div class="text-muted">Plots: ${city.plots.filter(p => p).length}/30 · Def: ${Math.floor(city.defense)}/${city.maxDef}</div>
      </div>
      <div style="margin-top:6px;display:flex;gap:16px;flex-wrap:wrap;font-size:11px;">
        <span>Population: <strong>${pop.total}</strong> (idle ${pop.idle}, workers ${pop.workers})</span>
        <span>Net gold/turn: <strong class="${net < 0 ? 'text-red' : 'text-green'}">${net}</strong></span>
        <span>Upkeep: <strong class="text-red">${up.final}g</strong>${up.reduction ? ` (-${up.reduction}% barracks/logistics)` : ''}</span>
      </div>
    </div>`;
  document.getElementById('city-warning').innerHTML = net < 0 ? `<div class="warning-box">Net gold ${net}/turn. Troops disband when gold runs out.</div>` : '';

  const container = document.getElementById('plots-container');
  container.innerHTML = '';
  city.plots.forEach((plot, index) => {
    const div = document.createElement('div');
    if (!plot) {
      div.className = 'plot empty';
      div.innerHTML = '<span>+ Construct</span>';
      div.onclick = () => openBuildModal(index);
    } else {
      div.className = 'plot';
      const b = BUILDINGS_DATA[plot.type];
      const q = city.constructionQueue.find(x => x.plotIndex === index);
      const isBuilding = !!q;
      const isMax = plot.level >= b.maxLevel, target = plot.level + 1;
      const cost = getBuildingCost(plot.type, target), time = getBuildingTime(plot.type, target);
      let prodInfo = '';
      if (b.production) prodInfo = `<div class="text-green" style="font-size:10px;">${Object.entries(b.production).map(([r, a]) => `+${a * plot.level} ${r}`).join(', ')}</div>`;
      const noDemo = isBuilding || (plot.type === 'townhall' && plot.level <= 1);
      div.innerHTML = `
        <div class="plot-header"><span>${b.name}</span><span class="text-gold">Lv.${plot.level}</span></div>
        <div class="text-muted" style="margin-bottom:4px;font-size:10px;flex-grow:1;">${b.desc}</div>
        <div class="text-muted" style="font-size:10px;">Pop +${(b.pop || 0) * plot.level} / Workers ${(b.workers || 0) * plot.level}</div>
        ${prodInfo}
        <div class="plot-costs">${isBuilding ? `Building Lv.${q.level}: ${q.finishTurn - state.turn}t left` : 'Next: ' + (isMax ? 'Max' : formatCost(cost))}</div>
        <div class="plot-time">${isMax || isBuilding ? '' : `Time: ${time}t`}</div>
        <div class="flex-row" style="gap:4px;">
          <button class="btn" onclick="upgradeBuilding('${city.id}',${index})" ${isBuilding || isMax || (plot.type === 'townhall' && !researched(city, 'basic_construction')) ? 'disabled' : ''}>${isBuilding ? 'Building...' : isMax ? 'Max' : (plot.type === 'townhall' && !researched(city, 'basic_construction')) ? 'Needs Basic Construction' : 'Upgrade'}</button>
          <button class="btn danger small" onclick="demolishBuilding('${city.id}',${index})" ${noDemo ? 'disabled' : ''}>Demolish</button>
        </div>`;
    }
    container.appendChild(div);
  });

  const nextCost = 1000 * state.cities.length, btn = document.getElementById('found-city-btn');
  btn.textContent = `Found New City (${nextCost}g)`;
  btn.disabled = city.resources.gold < nextCost;
  renderProvinceSection(city);
}

function renderProvinceSection(city) {
  const wrap = document.getElementById('province-container');
  if (!wrap) return;
  const towns = city.towns || [];
  if (!towns.some(t => t.id === state.activeTownId)) state.activeTownId = towns[0] ? towns[0].id : null;
  const town = towns.find(t => t.id === state.activeTownId) || null;

  let html = `<div class="province-panel">
    <div class="flex-between" style="margin-bottom:8px;">
      <h3>${esc(provinceName(city))} <span class="text-muted">(7x7 around ${esc(city.name)}) — Towns: ${towns.length}/${MAX_PROVINCE_TOWNS}</span></h3>
      <button class="btn primary small" onclick="establishProvinceTown()" ${towns.length >= MAX_PROVINCE_TOWNS ? 'disabled' : ''}>+ Establish Town (400g, 100 wood)</button>
    </div>`;

  if (!towns.length) {
    html += `<div class="text-muted">No towns in this province yet. Establish one above or click a land square inside your 7x7 province on the World Map.</div></div>`;
    wrap.innerHTML = html;
    return;
  }

  html += '<div class="flex-row" style="margin-bottom:10px;">';
  towns.forEach(t => {
    const cap = townAirstripCap(t);
    html += `<button class="town-tab ${t.id === town.id ? 'active' : ''}" onclick="state.activeTownId='${t.id}';renderCities()">
      ${esc(t.name)} <span class="text-muted">(${t.x},${t.y})</span>${cap ? ` ✈️${t.jets}/${cap}` : ''}
    </button>`;
  });
  html += '</div>';

  if (town) {
    const cap = townAirstripCap(town), wt = townWatchtowerBonus(town);
    html += `<div class="list-item" style="margin-bottom:8px;">
      <div><strong style="color:#eab308;">${esc(town.name)}</strong> <span class="text-muted">(${town.x}, ${town.y}) · Plots: ${town.plots.filter(p => p).length}/7</span>
      <div class="text-muted" style="font-size:11px;">Part of ${esc(provinceName(city))}${cap ? ` · Airstrip Cap: ${town.jets}/${cap} jets · Wing Fuel: ${town.wingFuel}/${town.jets * 6} · Depot Fuel: ${town.jetFuel}` : ''}${wt ? ` · Radar Bonus: +${wt}%` : ''}</div></div>
      <button class="btn small" onclick="renameSubTown('${town.id}')">Rename Town</button>
    </div>`;

    if (cap > 0) {
      const donorCities = state.cities.filter(c => c.troops.jet.count > 0);
      const otherAirstrips = allSubTowns().filter(t => t.id !== town.id && townParentCity(t)?.isPlayer && townAirstripCap(t) > 0);
      const targets = state.otherCities.filter(c => isAttackable(c.allianceId));
      html += `<div class="airstrip-box">
        <div class="flex-between"><strong>✈️ ${esc(town.name)} Airstrip Operations</strong><span class="text-muted">Stationed Jets: <strong>${town.jets}/${cap}</strong> | Wing Fuel: <strong>${town.wingFuel}/${town.jets * 6}</strong> | Local Depot: <strong>${town.jetFuel}</strong> jet_fuel</span></div>
        <div class="flex-row" style="font-size:11px;">
          <span>Land Jets from City:</span>
          <select id="air-src-city">${donorCities.length ? donorCities.map(c => `<option value="${c.id}">${esc(c.name)} (${c.troops.jet.count} jets, ${c.inventory.jet_fuel || 0} fuel)</option>`).join('') : '<option value="">No cities with jets</option>'}</select>
          <input type="number" id="air-land-amt" value="1" min="1" max="${Math.max(1, cap - town.jets)}" style="width:55px;">
          <button class="btn primary small" onclick="deployJetsToTown('${town.id}')" ${!donorCities.length || town.jets >= cap ? 'disabled' : ''}>Deploy Jets</button>
        </div>
        <div class="flex-row" style="font-size:11px;">
          <span>Fuel &amp; Refuel:</span>
          <input type="number" id="air-fuel-amt" value="12" min="1" style="width:55px;">
          <button class="btn small" onclick="sendFuelToTown('${town.id}')">Transfer Fuel from ${esc(city.name)}</button>
          <button class="btn success small" onclick="refuelTownJets('${town.id}')" ${town.jets <= 0 ? 'disabled' : ''}>Refuel Stationed Jets</button>
        </div>
        <div class="flex-row" style="font-size:11px;">
          <span>Redirect / Redeploy:</span>
          <input type="number" id="air-move-amt" value="${Math.max(1, town.jets)}" min="1" max="${Math.max(1, town.jets)}" style="width:55px;">
          <select id="air-move-dest">
            ${state.cities.map(c => `<option value="city:${c.id}">City: ${esc(c.name)} (Hangar)</option>`).join('')}
            ${otherAirstrips.map(t => `<option value="town:${t.id}">Town: ${esc(t.name)} (${esc(townParentCity(t).name)}) ${t.jets}/${townAirstripCap(t)}</option>`).join('')}
          </select>
          <button class="btn small" onclick="redeployJetsFromTown('${town.id}')" ${town.jets <= 0 ? 'disabled' : ''}>Fly / Relocate</button>
        </div>
        <div class="flex-row" style="font-size:11px;">
          <span>Airstrike from ${esc(town.name)}:</span>
          <select id="air-atk-target">${targets.length ? targets.map(e => `<option value="${e.id}">${esc(e.name)} [${cityTag(e)}] Def ${Math.floor(e.defense)}</option>`).join('') : '<option value="">No targets</option>'}</select>
          <input type="number" id="air-atk-amt" value="${Math.max(1, Math.min(town.jets, Math.floor(town.wingFuel / 6)))}" min="1" max="${Math.max(1, town.jets)}" style="width:55px;">
          <button class="btn danger small" onclick="launchTownAirstrike('${town.id}')" ${town.jets <= 0 || town.wingFuel < 6 || !targets.length ? 'disabled' : ''}>Launch Strike</button>
        </div>
      </div>`;
    }

    if (state.airFlights.length) {
      const allDestTowns = allSubTowns().filter(t => townParentCity(t)?.isPlayer && townAirstripCap(t) > 0);
      html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;background:#1a1a1a;">
        <strong>🛫 Airborne Jet Squadrons (Redirect Mid-Flight)</strong>`;
      state.airFlights.forEach(f => {
        const dName = f.destType === 'city' ? (cityById(f.destId)?.name || 'City') : (subTownById(f.destId)?.name || 'Town');
        html += `<div class="flex-row" style="width:100%;justify-content:space-between;font-size:11px;">
          <span>${f.jets} Jets (${esc(f.fromName)} → <strong>${esc(dName)}</strong>, ${Math.max(1, f.arriveTurn - state.turn)}t left)</span>
          <span class="flex-row">
            <select id="redir-${f.id}">
              ${state.cities.map(c => `<option value="city:${c.id}" ${f.destType === 'city' && f.destId === c.id ? 'selected' : ''}>City: ${esc(c.name)}</option>`).join('')}
              ${allDestTowns.map(t => `<option value="town:${t.id}" ${f.destType === 'town' && f.destId === t.id ? 'selected' : ''}>Town: ${esc(t.name)} (${t.jets}/${townAirstripCap(t)})</option>`).join('')}
            </select>
            <button class="btn primary small" onclick="redirectFlight('${f.id}')">Change Destination</button>
          </span>
        </div>`;
      });
      html += '</div>';
    }

    html += '<div class="plots-grid">';
    town.plots.forEach((plot, i) => {
      if (!plot) {
        html += `<div class="plot empty" onclick="openTownBuildModal('${town.id}',${i})"><span>+ Construct (Town)</span></div>`;
      } else {
        const b = TOWN_BUILDINGS_DATA[plot.type];
        const q = town.constructionQueue.find(x => x.plotIndex === i);
        const isMax = plot.level >= b.maxLevel, nextLv = plot.level + 1;
        const cost = getTownBuildingCost(plot.type, nextLv), time = getTownBuildingTime(plot.type, nextLv);
        html += `<div class="plot">
          <div class="plot-header"><span>${b.name}</span><span class="text-gold">Lv.${plot.level}</span></div>
          <div class="text-muted" style="margin-bottom:4px;font-size:10px;flex-grow:1;">${b.desc}</div>
          <div class="plot-costs">${q ? `Building Lv.${q.level}: ${q.finishTurn - state.turn}t left` : 'Next: ' + (isMax ? 'Max' : formatCost(cost))}</div>
          <div class="plot-time">${isMax || q ? '' : `Time: ${time}t`}</div>
          <div class="flex-row" style="gap:4px;">
            <button class="btn" onclick="upgradeTownBuilding('${town.id}',${i})" ${q || isMax ? 'disabled' : ''}>${q ? 'Building...' : isMax ? 'Max' : 'Upgrade'}</button>
            <button class="btn danger small" onclick="demolishTownBuilding('${town.id}',${i})" ${q ? 'disabled' : ''}>Demolish</button>
          </div>
        </div>`;
      }
    });
    html += '</div>';
  }
  html += '</div>';
  wrap.innerHTML = html;
}

let estTownCityId = null;
function establishProvinceTown(targetX, targetY) {
  const city = activeCity();
  if (!city) return;
  if (!city.towns) city.towns = [];
  if (city.towns.length >= MAX_PROVINCE_TOWNS) return gameWarn(`This province already has ${MAX_PROVINCE_TOWNS} towns.`);
  if (!canPay(city, { gold: 400, wood: 100 })) return gameWarn('Need 400 gold and 100 wood in ' + city.name + '.');
  const free = [];
  let overlapBlocked = 0;
  for (let dx = -TERR_R; dx <= TERR_R; dx++) {
    for (let dy = -TERR_R; dy <= TERR_R; dy++) {
      if (!dx && !dy) continue;
      const x = city.x + dx, y = city.y + dy;
      const why = canEstablishAt(city, x, y);
      if (!why) free.push({ x, y, d: Math.abs(dx) + Math.abs(dy) });
      else if (why.includes('got a town there first')) overlapBlocked++;
    }
  }
  if (targetX !== undefined && targetY !== undefined) {
    const why = canEstablishAt(city, targetX, targetY);
    if (why) return gameWarn(why);
  }
  if (!free.length) return gameWarn(overlapBlocked ? 'No owned land squares left (overlapping squares belong to an earlier province).' : 'No free land square left in this province.');
  estTownCityId = city.id;
  free.sort((a, b) => b.d - a.d);
  document.getElementById('est-town-parent').textContent = `Parent: ${provinceName(city)} (${city.towns.length}/${MAX_PROVINCE_TOWNS} towns)`;
  document.getElementById('est-town-name').value = TOWN_NAMES[(townIdCounter + city.towns.length * 2) % TOWN_NAMES.length];
  document.getElementById('est-town-square').innerHTML = free.map(s => `<option value="${s.x},${s.y}" ${targetX === s.x && targetY === s.y ? 'selected' : ''}>(${s.x}, ${s.y}) — ${Math.round(Math.hypot(s.x - city.x, s.y - city.y))} sq away</option>`).join('');
  document.getElementById('est-town-note').textContent = overlapBlocked ? `${overlapBlocked} overlapping square(s) excluded (owned by an earlier province).` : '';
  document.getElementById('establish-town-modal').classList.add('active');
}

function confirmEstablishTown() {
  const city = cityById(estTownCityId) || activeCity();
  if (!city) return;
  if (!city.towns) city.towns = [];
  if (city.towns.length >= MAX_PROVINCE_TOWNS) return gameWarn('Max towns reached.');
  if (!canPay(city, { gold: 400, wood: 100 })) return gameWarn('Need 400 gold and 100 wood.');
  const [sx, sy] = (document.getElementById('est-town-square').value || '').split(',').map(Number);
  const why = canEstablishAt(city, sx, sy);
  if (why) return gameWarn(why);
  const nm = document.getElementById('est-town-name').value.trim().slice(0, 24) || TOWN_NAMES[townIdCounter % TOWN_NAMES.length];
  pay(city, { gold: 400, wood: 100 });
  const tw = createSubTown(city, nm, sx, sy);
  city.towns.push(tw);
  state.activeTownId = tw.id;
  closeModal('establish-town-modal');
  addLog(`Established town "${tw.name}" in ${provinceName(city)} at (${tw.x}, ${tw.y}).`, 'green');
  renderAll();
}

async function renameSubTown(townId) {
  const tw = subTownById(townId);
  if (!tw) return;
  const n = await askName('New town name:', tw.name);
  if (n && n.trim()) {
    tw.name = n.trim().slice(0, 24);
    addLog(`Renamed town to ${tw.name}.`, 'gold');
    renderAll();
  }
}

function openTownBuildModal(townId, plotIndex) {
  const tw = subTownById(townId), city = townParentCity(tw);
  if (!tw || !city) return;
  const box = document.getElementById('build-modal-options');
  box.innerHTML = Object.entries(TOWN_BUILDINGS_DATA).map(([key, b]) => {
    const count = tw.plots.filter(p => p && p.type === key).length;
    const techOk = !b.req || researched(city, b.req), limitOk = count < b.limit;
    const cost = getTownBuildingCost(key, 1), can = canPay(city, cost);
    const why = !techOk ? `Requires research in ${city.name}: ${RESEARCH_DATA[b.req].name}` : !limitOk ? 'Limit reached' : !can ? `Not enough resources in ${city.name}` : '';
    return `<div class="list-item"><div class="list-item-info"><strong>${b.name}</strong><span class="text-muted">${b.desc}</span>
      <span class="text-muted">Cost (paid by ${esc(city.name)}): ${formatCost(cost)} | ${getTownBuildingTime(key, 1)}t | Built: ${count}/${b.limit}</span>
      ${why ? `<span class="text-red" style="font-size:10px;">${why}</span>` : ''}</div>
      <button class="btn primary" onclick="buildTownStructure('${townId}',${plotIndex},'${key}')" ${why ? 'disabled' : ''}>Build</button></div>`;
  }).join('');
  document.getElementById('build-modal').classList.add('active');
}

function buildTownStructure(townId, plotIndex, type) {
  const tw = subTownById(townId), city = townParentCity(tw), b = TOWN_BUILDINGS_DATA[type];
  if (!tw || !city || tw.plots[plotIndex]) return;
  if (b.req && !researched(city, b.req)) return;
  if (tw.plots.filter(p => p && p.type === type).length >= b.limit) return;
  const cost = getTownBuildingCost(type, 1);
  if (!canPay(city, cost)) return showToast('Not enough resources in ' + city.name + '.', 'red');
  pay(city, cost);
  tw.plots[plotIndex] = { type, level: 0 };
  tw.constructionQueue.push({ plotIndex, type, level: 1, finishTurn: state.turn + getTownBuildingTime(type, 1) });
  addLog(`${tw.name} (${provinceName(city)}): started building ${b.name}.`, 'gold');
  closeModal('build-modal');
  renderAll();
}

function upgradeTownBuilding(townId, plotIndex) {
  const tw = subTownById(townId), city = townParentCity(tw), plot = tw && tw.plots[plotIndex];
  if (!tw || !city || !plot) return;
  const b = TOWN_BUILDINGS_DATA[plot.type], target = plot.level + 1;
  if (plot.level >= b.maxLevel || tw.constructionQueue.some(q => q.plotIndex === plotIndex)) return;
  const cost = getTownBuildingCost(plot.type, target);
  if (!canPay(city, cost)) return showToast('Not enough resources in ' + city.name + '.', 'red');
  pay(city, cost);
  tw.constructionQueue.push({ plotIndex, type: plot.type, level: target, finishTurn: state.turn + getTownBuildingTime(plot.type, target) });
  addLog(`${tw.name}: upgrading ${b.name} to Lv.${target}.`, 'gold');
  renderAll();
}

async function demolishTownBuilding(townId, plotIndex) {
  const tw = subTownById(townId), plot = tw && tw.plots[plotIndex];
  if (!tw || !plot) return;
  if (tw.constructionQueue.some(q => q.plotIndex === plotIndex)) return showToast('Wait for construction to finish.', 'red');
  if (!(await askConfirm(`Demolish ${TOWN_BUILDINGS_DATA[plot.type].name} in ${tw.name}? No refund.`, 'Demolish Structure'))) return;
  if (plot.level > 1) plot.level--; else tw.plots[plotIndex] = null;
  addLog(`${tw.name}: demolished ${TOWN_BUILDINGS_DATA[plot.type].name}.`, 'red');
  renderAll();
}

// ---- Town Airstrip Jet Operations ----
function deployJetsToTown(townId) {
  const tw = subTownById(townId);
  if (!tw) return;
  const srcId = document.getElementById('air-src-city')?.value;
  const src = cityById(srcId);
  if (!src) return showToast('Select a source city.', 'red');
  const amt = Math.floor(+document.getElementById('air-land-amt').value || 0);
  if (amt < 1) return showToast('Enter how many jets to deploy.', 'red');
  if (amt > src.troops.jet.count) return showToast(`${src.name} only has ${src.troops.jet.count} jets.`, 'red');
  const cap = townAirstripCap(tw);
  const transit = state.airFlights.filter(f => f.destType === 'town' && f.destId === tw.id).reduce((s, f) => s + f.jets, 0);
  if (tw.jets + transit + amt > cap) return showToast(`Airstrip capacity exceeded (${tw.jets + transit}/${cap}).`, 'red');
  const fuelCost = amt * 2;
  if ((src.inventory.jet_fuel || 0) < fuelCost) return showToast(`Need ${fuelCost} jet_fuel in ${src.name} to launch.`, 'red');
  src.inventory.jet_fuel -= fuelCost;
  src.troops.jet.count -= amt;
  const dist = Math.hypot(tw.x - src.x, tw.y - src.y);
  if (src.id === tw.cityId || dist <= 5) {
    tw.jets += amt;
    addLog(`${src.name}: ${amt} Fighter Jets landed at ${tw.name} Airstrip.`, 'green');
  } else {
    const turns = Math.max(1, Math.ceil(dist / 25));
    state.airFlights.push({ id: 'fl' + (flightIdCounter++), fromName: src.name, fromX: src.x, fromY: src.y, destType: 'town', destId: tw.id, jets: amt, fuelPerJet: 0, arriveTurn: state.turn + turns });
    addLog(`${src.name}: ${amt} Fighter Jets launched toward ${tw.name} Airstrip (${turns}t flight).`, 'gold');
  }
  renderAll();
}

function sendFuelToTown(townId) {
  const tw = subTownById(townId), city = townParentCity(tw);
  if (!tw || !city) return;
  const amt = Math.floor(+document.getElementById('air-fuel-amt').value || 0);
  if (amt < 1) return;
  if ((city.inventory.jet_fuel || 0) < amt) return showToast(`${city.name} only has ${city.inventory.jet_fuel || 0} jet_fuel.`, 'red');
  city.inventory.jet_fuel -= amt;
  tw.jetFuel += amt;
  addLog(`Transferred ${amt} jet_fuel from ${city.name} to ${tw.name} Airstrip.`, 'green');
  renderAll();
}

function refuelTownJets(townId) {
  const tw = subTownById(townId), city = townParentCity(tw);
  if (!tw || !city || tw.jets <= 0) return;
  const needed = Math.max(0, tw.jets * 6 - tw.wingFuel);
  if (!needed) return showToast('All stationed jets are already fully fueled.', 'gold');
  let taken = Math.min(needed, tw.jetFuel);
  tw.jetFuel -= taken;
  const rem = needed - taken;
  if (rem > 0 && (city.inventory.jet_fuel || 0) > 0) {
    const fromCity = Math.min(rem, city.inventory.jet_fuel);
    city.inventory.jet_fuel -= fromCity;
    taken += fromCity;
  }
  if (taken <= 0) return showToast('No jet_fuel available at this town or parent city.', 'red');
  tw.wingFuel += taken;
  addLog(`${tw.name}: refueled jets (+${taken} fuel, wing fuel now ${tw.wingFuel}/${tw.jets * 6}).`, 'green');
  renderAll();
}

function redeployJetsFromTown(townId) {
  const tw = subTownById(townId);
  if (!tw || tw.jets <= 0) return;
  const amt = Math.floor(+document.getElementById('air-move-amt').value || 0);
  if (amt < 1 || amt > tw.jets) return showToast(`You have ${tw.jets} jets at ${tw.name}.`, 'red');
  const val = document.getElementById('air-move-dest').value;
  const [destType, destId] = val.split(':');
  const destObj = destType === 'city' ? cityById(destId) : subTownById(destId);
  if (!destObj) return;
  if (destType === 'town') {
    const cap = townAirstripCap(destObj);
    const transit = state.airFlights.filter(f => f.destType === 'town' && f.destId === destObj.id).reduce((s, f) => s + f.jets, 0);
    if (destObj.jets + transit + amt > cap) return showToast(`${destObj.name} Airstrip does not have room (${destObj.jets + transit}/${cap}).`, 'red');
  }
  const fuelNeed = amt * 2;
  if (tw.wingFuel + tw.jetFuel < fuelNeed) return showToast(`Need ${fuelNeed} fuel (wing or depot) at ${tw.name} to take off.`, 'red');
  const useWing = Math.min(tw.wingFuel, fuelNeed);
  tw.wingFuel -= useWing;
  tw.jetFuel -= (fuelNeed - useWing);
  const keepPerJet = tw.jets > 0 ? Math.floor(tw.wingFuel / tw.jets) : 0;
  const carried = Math.min(tw.wingFuel, keepPerJet * amt);
  tw.wingFuel = Math.max(0, tw.wingFuel - carried);
  tw.jets -= amt;
  const dist = Math.hypot(destObj.x - tw.x, destObj.y - tw.y);
  const turns = Math.max(1, Math.ceil(dist / 25));
  state.airFlights.push({ id: 'fl' + (flightIdCounter++), fromName: tw.name, fromX: tw.x, fromY: tw.y, destType, destId, jets: amt, fuelPerJet: Math.floor(carried / amt), arriveTurn: state.turn + turns });
  addLog(`${tw.name}: ${amt} Fighter Jets took off for ${destObj.name} (${turns}t).`, 'gold');
  renderAll();
}

function redirectFlight(flightId) {
  const f = state.airFlights.find(x => x.id === flightId);
  if (!f) return;
  const val = document.getElementById('redir-' + flightId)?.value;
  if (!val) return;
  const [destType, destId] = val.split(':');
  const destObj = destType === 'city' ? cityById(destId) : subTownById(destId);
  if (!destObj) return;
  if (destType === 'town') {
    const cap = townAirstripCap(destObj);
    const transit = state.airFlights.filter(x => x.id !== f.id && x.destType === 'town' && x.destId === destObj.id).reduce((s, x) => s + x.jets, 0);
    if (destObj.jets + transit + f.jets > cap) return showToast(`${destObj.name} Airstrip capacity full (${destObj.jets + transit}/${cap}).`, 'red');
  }
  f.destType = destType;
  f.destId = destId;
  const dist = Math.hypot(destObj.x - f.fromX, destObj.y - f.fromY);
  f.arriveTurn = Math.max(state.turn + 1, state.turn + Math.ceil(dist / 28));
  addLog(`Airborne squadron (${f.jets} jets) redirected to ${destObj.name} (arrives Turn ${f.arriveTurn}).`, 'gold');
  renderAll();
}

async function launchTownAirstrike(townId) {
  const tw = subTownById(townId), city = townParentCity(tw);
  if (!tw || !city) return;
  const targetId = document.getElementById('air-atk-target')?.value;
  const target = state.otherCities.find(c => c.id === targetId);
  if (!target) return;
  const amt = Math.floor(+document.getElementById('air-atk-amt').value || 0);
  if (amt < 1 || amt > tw.jets) return showToast('Invalid jet count.', 'red');
  const needFuel = amt * 6;
  if (tw.wingFuel < needFuel) return showToast(`Need ${needFuel} loaded wing fuel (refuel jets first).`, 'red');
  const rel = relationBetween(state.playerAllianceId, target.allianceId);
  if (state.playerAllianceId && target.allianceId && rel !== 'war') {
    if (!(await askConfirm(`This will declare WAR on [${cityTag(target)}]. Continue?`, 'Confirm Airstrike'))) return;
    if (!subTownById(townId) || !state.otherCities.find(c => c.id === targetId)) return;
    declareWarBetween(state.playerAllianceId, target.allianceId);
  }
  tw.wingFuel -= needFuel;
  const bonus = 1 + (forceBonus(city, 'aviation') + townWatchtowerBonus(tw)) / 100;
  const power = Math.floor(amt * UNITS.jet.str * bonus);
  const defBefore = Math.max(1, garrisonStrength(target) + target.defense);
  const kills = damageGarrison(target, power);
  const rate = Math.min(0.35, 0.03 + 0.2 * defBefore / (power + defBefore));
  const lost = Math.min(amt, randRound(amt * rate));
  tw.jets -= lost;
  tw.wingFuel = Math.min(tw.wingFuel, tw.jets * 6);
  addLog(`Airstrip ${tw.name} strikes ${target.name} with ${amt} Jets for ${power} damage — ${amt - lost}/${amt} returned${lost ? ` (${lost} lost)` : ''}.`, 'gold');
  const kl = Object.entries(kills).map(([k, n]) => n + ' ' + UNITS[k].name).join(', ');
  addLog(`${target.name} lost ${kl || 'no units'}. Defense: ${Math.floor(target.defense)}/${target.maxDef}.`, '');
  window.MP?.combatAction('airstrike', target, { damage: power, kills });
  renderAll();
}

// ============================================================================
// PRODUCTION / MILITARY / TRADES / RESEARCH RENDERERS
// ============================================================================
function setProdTab(tab) { state.prodTab = tab; renderProduction(); }
function renderProduction() {
  document.querySelectorAll('#view-production .sub-tab').forEach(t => t.classList.remove('active'));
  const el = document.getElementById('prod-tab-' + state.prodTab);
  if (el) el.classList.add('active');
  const city = activeCity(), box = document.getElementById('prod-subview');
  if (!city) { box.innerHTML = '<div class="text-muted">No active city yet.</div>'; return; }

  const group = recipes => {
    let html = '';
    for (const [key, r] of Object.entries(recipes)) {
      const hasB = hasBuilt(city, r.req), can = canPay(city, r.cost);
      html += `<div class="list-item"><div class="list-item-info">
        <strong>${r.name} (x${r.out})</strong>
        <span class="text-muted">Cost: ${Object.entries(r.cost).map(([k, v]) => v + ' ' + k).join(', ')} | ${r.time}t</span>
        <span class="text-muted" style="color:${hasB ? '#22c55e' : '#ef4444'};">Building: ${BUILDINGS_DATA[r.req].name}${hasB ? '' : ' (missing)'}</span></div>
        <div class="flex-row"><input type="number" id="prod-amt-${key}" value="10" min="1" style="width:55px;">
        <button class="btn" onclick="startProduction('x','${key}','prod-amt-${key}')" ${!can || !hasB ? 'disabled' : ''}>Make</button></div></div>`;
    }
    return html;
  };
  const queued = city.productionQueue.length
    ? `<h3 style="margin-top:12px;">In Production</h3>` + city.productionQueue.map(q => `<div class="text-muted">${q.amt} ${q.item} — ${q.finishTurn - state.turn}t left</div>`).join('')
    : '';
  if (state.prodTab === 'refine') box.innerHTML = `<p class="text-muted" style="margin-bottom:8px;">Consumes raw resources from ${esc(city.name)}.</p>${group(REFINE_RECIPES)}${queued}`;
  else if (state.prodTab === 'materials') box.innerHTML = `<p class="text-muted" style="margin-bottom:8px;">Consumes refined materials.</p>${group(MATERIAL_RECIPES)}${queued}`;
  else if (state.prodTab === 'ammo') box.innerHTML = `<p class="text-muted" style="margin-bottom:8px;">Ammunition is consumed when you launch attacks.</p>${group(AMMO_RECIPES)}${queued}`;
  else {
    let html = '<h3>Equipment &amp; Ammo Stockpile</h3>';
    for (const [k, v] of Object.entries(city.inventory)) {
      if (v > 0) html += `<div style="display:inline-block;margin:2px;background:#222;padding:3px 8px;border:1px solid #444;font-size:11px;">${k}: <strong>${v}</strong></div>`;
    }
    if (!Object.values(city.inventory).some(v => v > 0)) html += '<div class="text-muted">Empty.</div>';
    box.innerHTML = html + queued;
  }
}

function setMilTab(tab) { state.milTab = tab; renderMilitary(); }
function renderMilitary() {
  document.querySelectorAll('#view-military .sub-tab').forEach(t => t.classList.remove('active'));
  const el = document.getElementById('mil-tab-' + state.milTab);
  if (el) el.classList.add('active');
  const city = activeCity(), box = document.getElementById('mil-subview');
  if (!city) { box.innerHTML = '<div class="text-muted">No active city yet.</div>'; return; }

  if (state.milTab === 'overview') {
    let html = '<h3>Standing Forces</h3>';
    for (const [fk, force] of Object.entries(FORCES)) {
      let total = 0;
      force.units.forEach(u => { total += city.troops[u].count; });
      const cmdUnlocked = force.cmdResearches.filter(r => researched(city, r)).length;
      html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;">
        <div class="flex-between" style="width:100%;"><div><span class="force-badge">[${force.name}]</span></div>
        <div class="text-muted">Units: <strong>${total}</strong> | Commanders: <strong>${cmdUnlocked}/${force.cmdResearches.length}</strong> | Bonus: <strong class="text-gold">+${forceBonus(city, fk)}%</strong></div></div>
        <div style="margin-top:4px;font-size:11px;">${force.units.map(u => `${UNITS[u].name}: <strong>${city.troops[u].count}</strong>`).join(' &nbsp; ')}</div></div>`;
    }
    html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;"><div><span class="force-badge">[Diplomatic Units]</span></div>
      <div style="margin-top:4px;font-size:11px;">${['spy', 'thief'].map(u => `${UNITS[u].name}: <strong>${city.troops[u].count}</strong>`).join(' &nbsp; ')}</div></div>`;
    if (city.trainingQueue.length) html += '<h3 style="margin-top:12px;">In Training</h3>' + city.trainingQueue.map(q => `<div class="text-muted">${q.amt} ${UNITS[q.unit].name} — ${q.finishTurn - state.turn}t left</div>`).join('');
    box.innerHTML = html;
  } else if (state.milTab === 'production') {
    let html = '<p class="text-muted" style="margin-bottom:8px;">Capacity depends on the number and level of required buildings in this town. Cycle resets each turn.</p>';
    for (const [key, u] of Object.entries(UNITS)) {
      if (u.force === 'trade' || u.force === 'diplo') continue;
      const techOk = researched(city, u.tech), bt = UNIT_BUILDING_MAP[key];
      const bCount = city.plots.filter(p => p && p.type === bt && p.level > 0).length, bOk = bCount > 0;
      const reqHtml = Object.entries(u.req).map(([i, a]) => `<span style="color:${(city.inventory[i] || 0) >= a ? '#ddd' : '#ef4444'}">${a} ${i}</span>`).join(', ');
      const cap = getUnitProductionCap(city, key), used = city.troops[key].prod, capColor = used >= cap && cap > 0 ? '#ef4444' : '#22c55e';
      html += `<div class="list-item"><div class="list-item-info">
        <div><span class="force-badge">[${FORCES[u.force].name}]</span> <strong>${u.name}</strong></div>
        <span class="text-muted">Build cost: ${reqHtml}</span>
        <span class="text-muted">Str ${u.str} | Upkeep ${u.upkeep}g | ${u.time}t | Attack cost: ${u.ammo.per} ${u.ammo.resource}/unit</span>
        <span class="text-muted" style="color:${bOk ? '#22c55e' : '#ef4444'};">${BUILDINGS_DATA[bt].name}s: ${bCount}/${BUILDINGS_DATA[bt].limit} (Cap: ${cap}/cycle)</span>
        <div style="font-size:10px;margin-top:2px;">Produced this cycle: <strong style="color:${capColor}">${used}/${cap}</strong><div class="cap-bar"><div class="cap-fill" style="width:${cap > 0 ? Math.min(100, used / cap * 100) : 0}%;background:${capColor};"></div></div></div></div>
        <div class="flex-row"><input type="number" id="train-amt-${key}" value="1" min="1" style="width:55px;">
        <button class="btn" onclick="trainTroops('${key}')" ${!techOk || !bOk || used >= cap ? 'disabled' : ''}>${!techOk ? 'Locked' : !bOk ? 'Need ' + BUILDINGS_DATA[bt].name : used >= cap ? 'Capped' : 'Train'}</button></div></div>`;
    }
    box.innerHTML = html;
  } else if (state.milTab === 'commanders') {
    let html = '<p class="text-muted" style="margin-bottom:8px;">Each force has up to 3 commanders. Unlock slots via research, then appoint them.</p>';
    for (const [fk, force] of Object.entries(FORCES)) {
      if (!force.cmdResearches.length) continue;
      html += `<h3><span class="force-badge">[${force.name}]</span></h3><div class="grid-3">`;
      force.cmdResearches.forEach((rid, i) => {
        const slot = city.commanders[fk][i], bonus = force.cmdBonus[i];
        if (!researched(city, rid)) html += `<div class="cmd-card empty">🔒 Slot ${i + 1}<br><span style="font-size:10px;">Research: ${RESEARCH_DATA[rid].name}</span></div>`;
        else if (isAppointed(slot)) html += `<div class="cmd-card"><input type="text" class="cmd-name-input" value="${esc(slot.name)}" onchange="renameCommander('${fk}',${i},this.value)"><div class="text-muted" style="font-size:10px;">+${bonus}% ${force.name}</div><button class="btn danger small" onclick="retireCommander('${fk}',${i})">Retire</button></div>`;
        else html += `<div class="cmd-card"><div class="text-muted" style="font-size:11px;">Slot ${i + 1} empty (+${bonus}%)</div><button class="btn primary small" onclick="appointCommander('${fk}',${i})">Appoint</button></div>`;
      });
      html += '</div>';
    }
    box.innerHTML = html;
  } else if (state.milTab === 'diplo') {
    renderDiploPanel(box, city);
  } else {
    renderAttackPanel(box, city);
  }
}

function renderDiploPanel(box, city) {
  const bOk = hasBuilt(city, 'intel_center');
  let html = `<p class="text-muted" style="margin-bottom:8px;">Trained at the Intel Center (needs Special Operations research). Send them by clicking another player's city on the World Map.<br>
    <strong>Spies</strong> reveal a city's units · <strong>Thieves</strong> steal resources and bring them home.</p>`;
  ['spy', 'thief'].forEach(key => {
    const u = UNITS[key], techOk = researched(city, u.tech);
    const cap = getUnitProductionCap(city, key), used = city.troops[key].prod, capColor = used >= cap && cap > 0 ? '#ef4444' : '#22c55e';
    const reqHtml = Object.entries(u.req).map(([i, a]) => `<span style="color:${(city.inventory[i] || 0) >= a ? '#ddd' : '#ef4444'}">${a} ${i}</span>`).join(', ');
    html += `<div class="list-item"><div class="list-item-info">
      <div><span class="force-badge">[Diplomatic]</span> <strong>${u.name}</strong> <span class="text-muted">(owned: ${city.troops[key].count})</span></div>
      <span class="text-muted">Build cost: ${reqHtml}</span>
      <span class="text-muted">Upkeep ${u.upkeep}g | ${u.time}t</span>
      <span class="text-muted" style="color:${bOk ? '#22c55e' : '#ef4444'};">Intel Centers needed (Cap: ${cap}/cycle)</span>
      <div style="font-size:10px;margin-top:2px;">Produced this cycle: <strong style="color:${capColor}">${used}/${cap}</strong><div class="cap-bar"><div class="cap-fill" style="width:${cap > 0 ? Math.min(100, used / cap * 100) : 0}%;background:${capColor};"></div></div></div></div>
      <div class="flex-row"><input type="number" id="train-amt-${key}" value="1" min="1" style="width:55px;">
      <button class="btn" onclick="trainTroops('${key}')" ${!techOk || !bOk || used >= cap ? 'disabled' : ''}>${!techOk ? 'Locked' : !bOk ? 'Need Intel Center' : used >= cap ? 'Capped' : 'Train'}</button></div></div>`;
  });
  box.innerHTML = html;
}

function atkModeBar() {
  const m = state.atk.mode || 'attack';
  return `<div class="flex-row" style="margin-bottom:8px;"><button class="btn ${m === 'attack' ? 'primary' : ''}" onclick="state.atk.mode='attack';renderMilitary()">Attack (instant)</button><button class="btn ${m === 'occupy' ? 'primary' : ''}" onclick="state.atk.mode='occupy';renderMilitary()">Occupy: Ruin / Capture</button></div>`;
}

function renderAttackPanel(box, city) {
  const targets = state.otherCities.filter(c => isAttackable(c.allianceId));
  if (state.atk.mode === 'occupy' && targets.length) return renderOccupyPanel(box, city, targets);
  renderAttackPanelBase(box, city);
  box.insertAdjacentHTML('afterbegin', atkModeBar());
}

function renderOccupyPanel(box, city, targets) {
  if (!targets.some(e => e.id === state.atk.target)) state.atk.target = targets[0].id;
  const t = state.otherCities.find(c => c.id === state.atk.target), op = state.occupations.find(o => o.targetId === t.id);
  let body;
  if (op) {
    const left = op.readyTurn - state.turn, fromName = (cityById(op.fromId) || { name: '?' }).name, f = `${op.units.soldier} soldiers, ${op.units.tank} tanks`;
    body = left > 0
      ? `<div class="report-box">Occupation force (${f}) from ${esc(fromName)} is setting up. Ready in <strong>${left}</strong> turn${left === 1 ? '' : 's'}. ${esc(t.name)} cannot recover defense while besieged.</div><button class="btn danger" onclick="cancelOccupation('${op.id}')">Cancel &amp; recall troops</button>`
      : `<div class="report-box"><strong>Occupation ready</strong> (${f}). Decide the fate of ${esc(t.name)}:</div><div class="flex-row"><button class="btn danger" onclick="finishOccupation('${op.id}','ruin')">Ruin (erase city)</button><button class="btn success" onclick="finishOccupation('${op.id}','capture')">Capture (take command)</button><button class="btn" onclick="cancelOccupation('${op.id}')">Recall troops</button></div>`;
  } else if (t.defense > 0) {
    body = `<div class="warning-box">${esc(t.name)} still has defense ${Math.floor(t.defense)}/${t.maxDef}. Use <strong>Attack</strong> to wipe out its military and bring defense to 0 first.</div>`;
  } else {
    body = `<div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;"><span class="text-muted">Commit land troops from ${esc(city.name)} (away until the operation ends, min. 100 strength). Setup takes ${OCCUPY_TURNS} turns, then you choose Ruin or Capture.</span>
      <div class="flex-row">Soldiers (have ${city.troops.soldier.count}): <input type="number" id="occ-soldier" value="${Math.min(10, city.troops.soldier.count)}" min="0" style="width:60px;"> Tanks (have ${city.troops.tank.count}): <input type="number" id="occ-tank" value="0" min="0" style="width:60px;"> <button class="btn primary" onclick="startOccupation()">Begin Occupation</button></div></div>`;
  }
  box.innerHTML = atkModeBar() + `<p class="text-muted" style="margin-bottom:8px;">Ruin destroys every building and removes the city from the map. Capture puts it under your command. Both need a finished occupation first.</p>
    <div class="list-item"><label>Target: <select onchange="state.atk.target=this.value;renderMilitary()">${targets.map(e => `<option value="${e.id}" ${e.id === state.atk.target ? 'selected' : ''}>${esc(e.name)} [${cityTag(e)}] — Def ${Math.floor(e.defense)}</option>`).join('')}</select></label></div>` + body;
}

function renderAttackPanelBase(box, city) {
  const targets = state.otherCities.filter(c => isAttackable(c.allianceId));
  if (!targets.length) {
    box.innerHTML = '<div class="text-muted">No attackable targets on the map yet. Other players appear as they spawn, or check relations in the Alliance tab.</div>';
    return;
  }
  if (!targets.some(e => e.id === state.atk.target)) state.atk.target = targets[0].id;
  box.innerHTML = `<p class="text-muted" style="margin-bottom:8px;">Attacking from <strong>${esc(city.name)}</strong>. Attacking a NAP or None alliance city declares war. Reduce defense to 0 to occupy or ruin the city.</p>
    <div class="list-item"><label>Target: <select id="atk-target" onchange="state.atk.target=this.value">${targets.map(e => {
      const rel = relationBetween(state.playerAllianceId, e.allianceId);
      return `<option value="${e.id}" ${e.id === state.atk.target ? 'selected' : ''}>${esc(e.name)} [${cityTag(e)}] (${esc(e.ownerName || 'Player')}) — ${RELATIONS[rel].name} — Def ${Math.floor(e.defense)}</option>`;
    }).join('')}</select></label></div>
    <div class="list-item"><label>Force: <select id="atk-force" onchange="state.atk.force=this.value;renderUnitPicker()">${Object.entries(FORCES).filter(([, f]) => f.units.length).map(([k, f]) => `<option value="${k}" ${k === state.atk.force ? 'selected' : ''}>${f.name}</option>`).join('')}</select></label></div>
    <div id="atk-units"></div>`;
  renderUnitPicker();
}

function renderUnitPicker() {
  const city = activeCity(), fk = document.getElementById('atk-force')?.value;
  if (!city || !fk) return;
  const force = FORCES[fk], hasShipyard = hasBuilt(city, 'shipyard');
  let html = '';
  if (fk === 'naval') {
    html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;background:#1a1a1a;border-color:#555;"><strong>Naval Attack Options</strong>
      <div style="font-size:11px;margin-top:4px;color:${hasShipyard ? '#22c55e' : '#ef4444'};">Shipyard: ${hasShipyard ? 'YES' : 'NO (build one to launch naval attacks)'}</div>
      <div style="font-size:11px;margin-top:2px;">Warships can hit targets within 12 squares of the sea or a river. Carriers strike anywhere with loaded jets (max 5 per carrier).</div></div>`;
  }
  force.units.filter(u => u !== 'transport').forEach(u => {
    const unit = UNITS[u], available = city.troops[u].count, ar = unit.ammo.resource, stock = city.inventory[ar] || 0;
    let maxSend = Math.min(available, Math.floor(stock / unit.ammo.per)), disabled = maxSend <= 0, btn = 'Send';
    if (fk === 'naval' && !hasShipyard) { maxSend = 0; disabled = true; btn = 'No Shipyard'; }
    else if (u === 'carrier') btn = 'Load & Strike';
    html += `<div class="list-item"><div class="list-item-info"><strong>${unit.name}</strong>
      <span class="text-muted">Available: ${available} | Ammo: ${stock} ${ar} | Max sendable: <strong class="text-gold">${maxSend}</strong></span></div>
      <div class="flex-row">${u === 'carrier' ? `<input type="number" id="atk-jet-load" value="1" min="0" style="width:50px;" title="Jets to load (5 per carrier)">` : ''}
      <input type="number" id="atk-amt-${u}" value="0" min="0" max="${maxSend}" style="width:60px;">
      <button class="btn primary" onclick="launchSingle('${fk}','${u}')" ${disabled ? 'disabled' : ''}>${btn}</button></div></div>`;
  });
  document.getElementById('atk-units').innerHTML = html || '<div class="text-muted">No units in this force.</div>';
}

function setTradeTab(tab) { state.tradeTab = tab; renderTrades(); }
function renderTrades() {
  document.querySelectorAll('#view-trades .sub-tab').forEach(t => t.classList.remove('active'));
  const el = document.getElementById('trade-tab-' + state.tradeTab);
  if (el) el.classList.add('active');
  const city = activeCity(), box = document.getElementById('trade-subview');
  if (!city) { box.innerHTML = '<div class="text-muted">No active city yet.</div>'; return; }

  const vehicleCard = (v, big) => {
    const unit = UNITS[v], techOk = researched(city, unit.tech), count = city.troops[v].count, used = city.troops[v].prod, cap = getUnitProductionCap(city, v);
    const dis = !techOk || used >= cap || cap <= 0;
    return `<div class="list-item"><div class="list-item-info"><strong>${unit.name}</strong>
      ${big ? `<span class="text-muted">Cost: ${Object.entries(unit.req).map(([k, a]) => a + ' ' + k).join(', ')}</span>` : ''}
      <span class="text-muted">Owned: ${count} | Cycle: ${used}/${cap}</span></div>
      <button class="btn ${big ? 'primary' : 'small'}" onclick="buildTradeVehicle('${v}')" ${dis ? 'disabled' : ''}>${!techOk ? 'Locked' : dis ? 'Capped' : 'Build'}</button></div>`;
  };

  if (state.tradeTab === 'hubs') {
    if (!hasBuilt(city, 'trade_hub')) {
      box.innerHTML = `<div class="warning-box">You need a finished Trade Hub in this city to access local traders.</div><p class="text-muted">Build one from City Management (requires Trade Hubs research).</p>`;
      return;
    }
    const hub = city.plots.find(p => p && p.type === 'trade_hub' && p.level > 0);
    const mult = 1 + (researched(city, 'trade_profit_1') ? 0.1 : 0) + (researched(city, 'trade_profit_2') ? 0.2 : 0);
    let html = `<h3>Traders at ${esc(city.name)} Hub (Lv.${hub.level})</h3><div class="grid-3">`;
    TRADE_OFFERS.forEach((o, i) => {
      const have = city.inventory[o.costRes] || 0, hasV = city.troops[o.vec].count >= 1;
      html += `<div class="cmd-card"><div style="font-weight:bold;color:#eab308;">Offer #${i + 1}</div>
        <div class="text-muted" style="font-size:11px;">Sell ${o.costAmt} ${o.costRes} for <strong>${Math.floor(o.amt * mult)} Gold</strong></div>
        <div class="text-muted" style="font-size:10px;">Stock: ${have} | Needs 1x ${UNITS[o.vec].name} (${hasV ? 'have ' + city.troops[o.vec].count : 'none'})</div>
        <button class="btn primary small" onclick="acceptTrade(${i})" ${have < o.costAmt || !hasV ? 'disabled' : ''}>Accept</button></div>`;
    });
    box.innerHTML = html + `</div><h3 style="margin-top:15px;">Cargo Fleet</h3><div class="grid-3">${['cargo_van', 'cargo_ship', 'cargo_plane'].map(v => vehicleCard(v, false)).join('')}</div>`;
  } else {
    box.innerHTML = `<h3>Cargo Fleet &amp; Logistics</h3><p class="text-muted" style="margin-bottom:8px;">Cargo vehicles are consumed by trade offers.</p><div class="grid-2">${['cargo_van', 'cargo_ship', 'cargo_plane'].map(v => vehicleCard(v, true)).join('')}</div>`;
  }
}

function renderResearch() {
  const city = activeCity();
  if (!city) {
    document.getElementById('research-queue-badge').textContent = 'Queue: 0/2';
    document.getElementById('research-tabs-container').innerHTML = '';
    document.getElementById('research-active-queue').innerHTML = '';
    document.getElementById('research-recent-completed').innerHTML = '';
    document.getElementById('research-tree-container').innerHTML = '';
    return;
  }
  document.getElementById('research-queue-badge').textContent = `Queue: ${city.researchQueue.length}/2`;
  const cats = ['Overview', 'Infrastructure', 'Town Buildings', 'Land Forces', 'Aviation Forces', 'Naval Forces', 'Warhead Forces', 'Special Forces', 'Trade', 'Diplomacy'];
  document.getElementById('research-tabs-container').innerHTML = cats.map(cat => {
    const id = cat.replace(/\s+/g, '-').toLowerCase();
    return `<button class="sub-tab ${state.researchSubTab === id ? 'active' : ''}" onclick="setResearchSubTab('${id}')">${cat}</button>`;
  }).join('');
  const ov = document.getElementById('research-subview-overview'), tr = document.getElementById('research-subview-tree');
  if (state.researchSubTab === 'overview') {
    ov.style.display = 'block';
    tr.style.display = 'none';
    renderResearchOverview();
  } else {
    ov.style.display = 'none';
    tr.style.display = 'block';
    renderResearchTree(state.researchSubTab);
  }
}
function setResearchSubTab(t) { state.researchSubTab = t; renderResearch(); }
function renderResearchOverview() {
  const city = activeCity();
  document.getElementById('research-active-queue').innerHTML = city.researchQueue.length
    ? city.researchQueue.map(q => {
      const r = RESEARCH_DATA[q.key];
      return `<div class="research-overview-item" style="display:flex;justify-content:space-between;align-items:center;"><div><strong>${r.name}</strong> <span class="text-muted">(${r.cat})</span><div class="text-muted" style="font-size:11px;">${r.desc}</div></div><div class="text-gold">${q.finishTurn - state.turn}t left</div></div>`;
    }).join('')
    : '<div class="text-muted">No active research in this town.</div>';
  const recent = Object.entries(city.research).filter(([, v]) => v && v.completed).map(([k, v]) => ({ name: RESEARCH_DATA[k].name, cat: RESEARCH_DATA[k].cat, turn: v.completedTurn || 0 })).sort((a, b) => b.turn - a.turn).slice(0, 5);
  document.getElementById('research-recent-completed').innerHTML = recent.length
    ? recent.map(r => `<div class="research-overview-item" style="display:flex;justify-content:space-between;opacity:.9;"><div><strong>${r.name}</strong> <span class="text-muted">(${r.cat})</span></div><div class="text-gold">Turn ${r.turn}</div></div>`).join('')
    : '<div class="text-muted">None yet in this town.</div>';
}
function renderResearchTree(categoryId) {
  const city = activeCity(), c = document.getElementById('research-tree-container');
  const catName = categoryId.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
  let html = `<h3>${catName} Research</h3><div class="grid-2">`;
  for (const [key, r] of Object.entries(RESEARCH_DATA)) {
    if (r.cat !== catName) continue;
    const isComp = researched(city, key), isQ = city.researchQueue.some(q => q.key === key), reqMet = hasBuilding(city, r.reqBuilding);
    const dis = isComp || isQ || !reqMet || city.resources.gold < r.cost || city.researchQueue.length >= 2;
    html += `<div class="research-tree-card" style="${isComp ? 'opacity:.5;' : ''}"><div style="font-weight:bold;">${r.name}</div>
      <div class="text-muted" style="font-size:10px;margin-bottom:4px;">${r.desc}</div>
      ${r.reqBuilding ? `<div class="${reqMet ? 'text-green' : 'text-red'}" style="font-size:10px;">Req: ${(BUILDINGS_DATA[r.reqBuilding.building] || TOWN_BUILDINGS_DATA[r.reqBuilding.building]).name} Lv.${r.reqBuilding.level}</div>` : ''}
      <div class="flex-between" style="margin-top:6px;font-size:11px;"><span class="text-gold">${r.cost}g</span><span class="text-muted">${r.time}t</span></div>
      <button class="btn" style="margin-top:6px;" onclick="startResearch('${key}')" ${dis ? 'disabled' : ''}>${isComp ? 'Done' : isQ ? 'Queued' : 'Start'}</button></div>`;
  }
  c.innerHTML = html + '</div>';
}

// ============================================================================
// ALLIANCE TAB & EDITOR
// ============================================================================
async function createAllianceFromUI() {
  const name = (document.getElementById('new-alli-name')?.value || '').trim().slice(0, 30);
  const ticker = (document.getElementById('new-alli-ticker')?.value || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  const color = document.getElementById('new-alli-color')?.value || '#eab308';
  if (!name || ticker.length < 2) return showToast('Enter an alliance name and a 2-4 character ticker.', 'red');
  if (Object.values(state.alliances).some(a => a.ticker === ticker)) return showToast('That ticker is already in use.', 'red');
  if (!window.MP?.createAlliance) return showToast('Log in first to create a multiplayer alliance.', 'red');
  await window.MP.createAlliance(name, ticker, color);
}

async function leaveMyAlliance() {
  const me = state.alliances[state.playerAllianceId];
  if (!me) return;
  if (!(await askConfirm(`Leave [${me.ticker}] ${me.name}? You will become independent with no alliance.`, 'Leave Alliance'))) return;
  if (window.MP?.leaveAlliance) return await window.MP.leaveAlliance(false);
}

function canOpenEditAlliance() { return hasPerm('manage') || hasPerm('kick'); }
function setAllianceTab(t) {
  if (t === 'edit' && !canOpenEditAlliance()) return showToast("You don't have permission to open Edit Alliance.", 'red');
  state.allianceTab = t;
  renderAlliance();
}

function renderAlliance() {
  const ed = document.getElementById('alliance-desc-editor');
  if (ed && document.activeElement === ed) return;
  const c = document.getElementById('alliance-container');
  const me = state.playerAllianceId ? state.alliances[state.playerAllianceId] : null;

  if (!me) {
    const myInvs = state.incomingAllianceInvites || [];
    const openAlliances = Object.values(state.alliances).filter(a => a.recruitOpen);
    const allAlliances = Object.values(state.alliances);
    const h = `<div class="grid-2">
      <div class="list-item" style="flex-direction:column;align-items:flex-start;gap:8px;">
        <h3>No Alliance (Independent)</h3>
        <p class="text-muted">You are not in any alliance. Create your own alliance below, accept an invitation, or join an open alliance.</p>
        <label style="width:100%;">Alliance Name: <input type="text" id="new-alli-name" maxlength="30" placeholder="e.g. Iron Vanguard" style="width:100%;"></label>
        <div class="flex-row" style="width:100%;">
          <label style="flex:1;">Ticker (2-4): <input type="text" id="new-alli-ticker" maxlength="4" placeholder="IRON" style="width:100%;"></label>
          <label style="width:90px;">Color: <input type="color" id="new-alli-color" value="${state.playerColor || '#eab308'}" style="width:100%;height:26px;"></label>
        </div>
        <button class="btn primary" onclick="createAllianceFromUI()">Create Alliance</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;">
          <h3>Incoming Alliance Invites</h3>
          ${myInvs.length ? myInvs.map(inv => `<div class="flex-between" style="width:100%;padding:4px 0;border-bottom:1px solid #333;"><span><strong>[${esc(inv.ticker)}] ${esc(inv.allianceName)}</strong> <span class="text-muted">(by ${esc(inv.from)})</span></span><span class="flex-row"><button class="btn success small" onclick="window.MP?.acceptInvite('${inv.allianceId}')">Join</button><button class="btn danger small" onclick="state.incomingAllianceInvites=state.incomingAllianceInvites.filter(x=>x.allianceId!=='${inv.allianceId}');renderAll()">Decline</button></span></div>`).join('') : '<span class="text-muted">No pending invitations.</span>'}
        </div>
        <div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;">
          <h3>Open Alliances in World</h3>
          ${openAlliances.length ? openAlliances.map(a => { const mc = Object.keys(a.memberRoles || {}).length || a.members?.length || 0; return `<div class="flex-between" style="width:100%;padding:4px 0;border-bottom:1px solid #333;"><span><strong style="color:${a.color};">[${esc(a.ticker)}] ${esc(a.name)}</strong> <span class="text-muted">(${mc}) — ${esc(a.recruitMsg || 'Open')}</span></span><span class="flex-row"><button class="btn small" onclick="viewAllianceProfile('${a.id}')">Profile</button><button class="btn primary small" onclick="window.MP?.joinAlliance('${a.id}')">Join</button></span></div>`; }).join('') : '<span class="text-muted">No open alliances right now.</span>'}
        </div>
      </div>
    </div>
    <h3 style="margin-top:12px;">All Known Alliances</h3>
    ${allAlliances.length ? allAlliances.map(a => `<div class="list-item"><div><strong style="color:${a.color};">[${esc(a.ticker)}] ${esc(a.name)}</strong> <span class="perm-badge">${Object.keys(a.memberRoles || {}).length || a.members?.length || 0} members</span></div><button class="btn small" onclick="viewAllianceProfile('${a.id}')">Profile</button></div>`).join('') : '<div class="text-muted">No player alliances founded yet.</div>'}`;
    c.innerHTML = h;
    return;
  }

  const canDiplo = hasPerm('diplo'), canManage = hasPerm('manage'), canInvite = hasPerm('invite'), canKick = hasPerm('kick'), canEdit = canOpenEditAlliance();
  if (state.allianceTab === 'edit' && !canEdit) state.allianceTab = 'overview';
  const tab = state.allianceTab;
  let content = '';

  if (tab === 'overview') {
    const members = me.memberRoles || {}, roles = me.roles || [];
    const myRole = roles.find(r => r.id === members[state.playerMemberName]);
    const memberCount = Object.keys(members).length;
    const totalTowns = state.cities.reduce((s, ct) => s + (ct.towns ? ct.towns.length : 0), 0);
    const relRows = Object.keys(state.alliances).filter(id => id !== state.playerAllianceId).map(id => {
      const o = state.alliances[id], r = RELATIONS[relationBetween(state.playerAllianceId, id)];
      return `<div class="flex-between" style="padding:3px 0;border-bottom:1px solid #2c2c2c;"><span><strong style="color:${o.color};">[${esc(o.ticker)}] ${esc(o.name)}</strong></span><span style="color:${r.color};font-weight:bold;">${r.name}</span></div>`;
    }).join('');
    content = `<div class="grid-2">
      <div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;">
        <h3 style="color:${me.color};">[${esc(me.ticker)}] ${esc(me.name)}</h3>
        <div class="text-muted">Members: <strong>${memberCount}</strong> | Cities: <strong>${state.cities.length}</strong> | Province Towns: <strong>${totalTowns}</strong></div>
        <div class="text-muted">Recruitment: <strong class="${me.recruitOpen ? 'text-green' : 'text-red'}">${me.recruitOpen ? 'Open' : 'Invite Only'}</strong></div>
        <div class="alli-desc" style="background:#1a1a1a;border:1px solid #333;padding:8px;width:100%;margin-top:4px;">${sanitizeHtml(me.desc || '<span class="text-muted">No alliance charter set.</span>')}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:8px;">
        <div class="list-item" style="flex-direction:column;align-items:flex-start;gap:4px;">
          <h3>Your Standing</h3>
          <div>Member: <strong>${esc(state.playerMemberName)}</strong> — Role: <strong class="text-gold">${myRole ? esc(myRole.name) : 'None'}</strong></div>
          <div style="margin-top:4px;">
            <span class="perm-badge">Invite: ${canInvite ? 'Yes' : 'No'}</span>
            <span class="perm-badge">Diplomacy: ${canDiplo ? 'Yes' : 'No'}</span>
            <span class="perm-badge">Kick: ${canKick ? 'Yes' : 'No'}</span>
            <span class="perm-badge">Manage: ${canManage ? 'Yes' : 'No'}</span>
          </div>
          <button class="btn danger small" style="margin-top:6px;" onclick="leaveMyAlliance()">Leave Alliance</button>
        </div>
        <div class="list-item" style="flex-direction:column;align-items:flex-start;gap:4px;">
          <h3>Diplomatic Summary</h3>
          <div style="width:100%;font-size:12px;">${relRows || '<span class="text-muted">No other alliances founded yet.</span>'}</div>
        </div>
      </div>
    </div>`;
  } else if (tab === 'diplomacy') {
    let html = '<h3>Alliance Relations</h3><p class="text-muted" style="margin-bottom:8px;">War is immediate. Other relations require the other side to accept.</p>';
    if (state.proposals.incoming.length) {
      html += '<h3 style="margin-top:10px;">Incoming Proposals</h3>';
      state.proposals.incoming.forEach(p => {
        const f = getAlliance(p.from);
        html += `<div class="list-item" style="border-color:#eab308;flex-direction:column;align-items:flex-start;gap:4px;"><div><strong style="color:${f.color};">[${esc(f.ticker)}] ${esc(f.name)}</strong> proposes <strong>${RELATIONS[p.rel].name}</strong></div><div class="text-muted">${RELATIONS[p.rel].desc}</div>
        <div class="flex-row"><button class="btn success" onclick="acceptProposal('${p.id}')" ${!canDiplo ? 'disabled' : ''}>Accept</button><button class="btn danger" onclick="rejectProposal('${p.id}')" ${!canDiplo ? 'disabled' : ''}>Reject</button></div></div>`;
      });
    }
    if (state.proposals.outgoing.length) {
      html += '<h3 style="margin-top:10px;">Outgoing Proposals</h3>';
      state.proposals.outgoing.forEach(p => {
        const t = getAlliance(p.target);
        html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;gap:4px;opacity:.8;"><div>Proposal to <strong style="color:${t.color};">[${esc(t.ticker)}] ${esc(t.name)}</strong>: <strong>${RELATIONS[p.rel].name}</strong></div><div class="text-muted">Awaiting response (sent turn ${p.turn}).</div><button class="btn danger small" onclick="cancelProposal('${p.id}')" ${!canDiplo ? 'disabled' : ''}>Cancel</button></div>`;
      });
    }
    html += '<h3 style="margin-top:10px;">Known Alliances</h3>';
    const others = Object.keys(state.alliances).filter(aid => aid !== state.playerAllianceId);
    if (!others.length) {
      html += '<div class="text-muted">No other alliances in the world yet.</div>';
    } else {
      others.forEach(aid => {
        const o = state.alliances[aid], rel = relationBetween(state.playerAllianceId, aid), ri = RELATIONS[rel];
        const members = (o.members || []).map(cid => { const ct = allCities().find(cc => cc.id === cid); return ct ? ct.name : cid; }).join(', ');
        html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;"><div class="flex-between" style="width:100%;"><div><strong style="color:${o.color};">[${esc(o.ticker)}] ${esc(o.name)}</strong></div><div class="flex-row"><span class="text-muted">${esc(members) || '—'}</span><button class="btn small" onclick="viewAllianceProfile('${aid}')">Profile</button></div></div>
          <div class="flex-row" style="gap:8px;"><span>Relation: <strong style="color:${ri.color};">${ri.name}</strong></span>
          <select id="treaty-sel-${aid}" ${!canDiplo ? 'disabled' : ''}>${Object.entries(RELATIONS).filter(([k]) => k !== 'war' && k !== rel).map(([k, r]) => `<option value="${k}" style="color:${r.color};">${k === 'none' ? 'None (end relation)' : r.name}</option>`).join('')}</select>
          <button class="btn primary" onclick="sendTreaty('${aid}')" ${!canDiplo || state.proposals.outgoing.some(p => p.target === aid) ? 'disabled' : ''}>Send Treaty Offer</button>
          <button class="btn danger" onclick="declareWarOn('${aid}')" ${!canDiplo || rel === 'war' ? 'disabled' : ''}>Declare War</button></div>
          <span class="text-muted" style="font-size:11px;">${ri.desc}</span>
          ${state.proposals.outgoing.some(p => p.target === aid) ? '<div class="text-gold" style="font-size:10px;">Proposal pending...</div>' : ''}</div>`;
      });
    }
    if (!canDiplo) html += '<div class="warning-box" style="margin-top:8px;">You lack the Diplomacy permission in this alliance.</div>';
    content = html;
  } else if (tab === 'members') {
    const members = me.memberRoles || {}, roles = me.roles || [];
    let html = '<h3>Alliance Members</h3><p class="text-muted" style="margin-bottom:8px;">Roster of current alliance members and their assigned roles.</p>';
    for (const name in members) {
      const role = roles.find(r => r.id === members[name]), isMe = name === state.playerMemberName;
      html += `<div class="list-item">
        <div><strong>${esc(name)}</strong>${isMe ? ' <span class="text-green">(You)</span>' : ''} — <span class="text-gold">${role ? esc(role.name) : '?'}</span></div>
        <div class="text-muted">${role ? `Invite:${role.perms.invite ? 'Y' : 'N'} · Diplo:${role.perms.diplo ? 'Y' : 'N'} · Kick:${role.perms.kick ? 'Y' : 'N'} · Manage:${role.perms.manage ? 'Y' : 'N'}` : ''}</div>
      </div>`;
    }
    content = html;
  } else if (tab === 'recruitment') {
    const roles = me.roles || [], invites = me.pendingInvites || [];
    let html = '<h3>Alliance Recruitment</h3>';
    html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;gap:6px;">
      <div class="flex-between" style="width:100%;">
        <span>Status: <strong class="${me.recruitOpen ? 'text-green' : 'text-red'}">${me.recruitOpen ? 'Open Recruitment' : 'Invite Only'}</strong></span>
        ${canManage ? `<button class="btn small" onclick="toggleRecruitOpen()">${me.recruitOpen ? 'Set Invite Only' : 'Set Open'}</button>` : ''}
      </div>
      <div class="text-muted" style="width:100%;">${canManage ? `<input type="text" id="recruit-msg-input" value="${esc(me.recruitMsg || '')}" style="width:80%;"> <button class="btn small primary" onclick="saveRecruitMsg()">Save Notice</button>` : esc(me.recruitMsg || 'No recruitment notice.')}</div>
    </div>`;
    if (canInvite) {
      html += `<div class="list-item"><div class="flex-row">
        <input type="text" id="invite-name" placeholder="Player ID to invite" style="width:180px;">
        <select id="invite-role">${roles.map(r => `<option value="${r.id}">${esc(r.name)}</option>`).join('')}</select>
        <button class="btn primary" onclick="inviteMember()">Send Invite</button>
      </div></div>`;
    } else html += '<div class="warning-box">You lack the Invite permission to send recruitment invites.</div>';
    const myInvs = state.incomingAllianceInvites || [];
    if (myInvs.length) {
      html += '<h3 style="margin-top:10px;">Your Incoming Alliance Invites</h3>';
      myInvs.forEach(inv => {
        html += `<div class="list-item" style="border-color:#22c55e;"><div><strong>[${esc(inv.ticker)}] ${esc(inv.allianceName)}</strong> <span class="text-muted">(by ${esc(inv.from)})</span></div>
          <div class="flex-row"><button class="btn success small" onclick="window.MP?.acceptInvite('${inv.allianceId}')">Join</button><button class="btn danger small" onclick="state.incomingAllianceInvites=state.incomingAllianceInvites.filter(x=>x.allianceId!=='${inv.allianceId}');renderAll()">Decline</button></div></div>`;
      });
    }
    if (invites.length) {
      html += '<h3 style="margin-top:10px;">Outgoing Invitations</h3>';
      invites.forEach((inv, i) => {
        const r = roles.find(x => x.id === inv.roleId);
        html += `<div class="list-item"><div><strong>${esc(inv.name)}</strong> — Starting Role: <span class="text-gold">${r ? esc(r.name) : '?'}</span></div>
          <div class="flex-row">${canInvite ? `<button class="btn danger small" onclick="cancelInvite(${i})">Revoke</button>` : ''}</div></div>`;
      });
    }
    const openAlliances = Object.values(state.alliances).filter(a => a.id !== state.playerAllianceId && a.recruitOpen);
    if (openAlliances.length) {
      html += '<h3 style="margin-top:10px;">Open Alliances in World</h3>';
      openAlliances.forEach(a => {
        const mc = Object.keys(a.memberRoles || {}).length || a.members?.length || 0;
        html += `<div class="list-item"><div><strong style="color:${a.color};">[${esc(a.ticker)}] ${esc(a.name)}</strong> <span class="text-muted">(${mc} members) — ${esc(a.recruitMsg || 'Open')}</span></div>
          <div class="flex-row"><button class="btn small" onclick="viewAllianceProfile('${a.id}')">Profile</button><button class="btn primary small" onclick="window.MP?.joinAlliance('${a.id}')">Join</button></div></div>`;
      });
    }
    content = html;
  } else if (tab === 'edit') {
    const members = me.memberRoles || {}, roles = me.roles || [];
    let html = '<h3>Edit Alliance</h3>';
    if (canManage) {
      html += `<div class="list-item" style="flex-direction:column;align-items:flex-start;gap:8px;margin-bottom:12px;">
        <strong>Alliance Profile</strong>
        <div class="flex-row" style="gap:8px;width:100%;">
          <label style="flex:1;">Name: <input type="text" id="edit-alli-name" value="${esc(me.name)}" style="width:100%;"></label>
          <label style="width:80px;">Ticker: <input type="text" id="edit-alli-ticker" value="${esc(me.ticker)}" maxlength="4" style="width:100%;"></label>
          <label style="width:80px;">Color: <input type="color" id="edit-alli-color" value="${me.color}" style="width:100%;height:24px;"></label>
        </div>
        <div style="width:100%;"><div class="rich-toolbar" onmousedown="if(event.target.tagName==='BUTTON')event.preventDefault()">
          <button onclick="formatDoc('bold')"><b>B</b></button><button onclick="formatDoc('italic')"><i>I</i></button>
          <button onclick="formatDoc('underline')"><u>U</u></button><button onclick="formatDoc('strikeThrough')"><s>S</s></button>
          <button onclick="formatDoc('formatBlock','H1')">H1</button><button onclick="formatDoc('formatBlock','H2')">H2</button><button onclick="formatDoc('formatBlock','H3')">H3</button><button onclick="formatDoc('formatBlock','P')">Text</button>
          <button onclick="formatDoc('insertUnorderedList')">• List</button><button onclick="formatDoc('insertOrderedList')">1. List</button>
          <input type="color" title="Text color" value="#eab308" style="width:26px;height:24px;padding:0;border:1px solid #555;background:#222;" onchange="formatDoc('foreColor',this.value)">
          <button onclick="formatDoc('formatBlock','BLOCKQUOTE')">❝ Quote</button>
          <button onclick="formatDoc('justifyLeft')">Left</button><button onclick="formatDoc('justifyCenter')">Center</button><button onclick="formatDoc('justifyRight')">Right</button>
          <button onclick="formatDoc('insertHorizontalRule')">―</button>
          <button onclick="insertAlliLink()">🔗 Link</button><button onclick="linkifyEditorNow()">✨ Linkify</button><button onclick="formatDoc('unlink')">Unlink</button>
          <button onclick="document.getElementById('alli-img-file').click()">🖼 Upload Img</button>
          <button onclick="insertAlliImgUrl()">🌐 Img URL</button>
          <button onclick="formatDoc('removeFormat')">Clear</button>
          <input type="file" id="alli-img-file" accept="image/*" style="display:none" onchange="insertAlliImage(this)">
          <button onclick="toggleSource()">&lt;/&gt; Source</button></div>
          <div id="alliance-desc-editor" class="rich-editor" contenteditable="true" placeholder="Enter alliance description here...">${sanitizeHtml(me.desc || '')}</div>
          <textarea id="alliance-desc-source" style="display:none;width:100%;height:150px;font-family:monospace;margin-top:4px;"></textarea></div>
        <button class="btn success" onclick="saveAllianceProfile()">Save Profile</button>
      </div>`;
      html += `<div class="flex-between" style="margin-bottom:6px;"><h3>Role Organizing</h3><button class="btn primary small" onclick="createRole()">+ New Role</button></div>`;
      roles.forEach((r, i) => {
        const f = r.id === 'r1';
        html += `<div class="list-item">
          <div><strong>${esc(r.name)}</strong><br><span class="text-muted">Invite:${r.perms.invite ? 'Y' : 'N'} · Diplo:${r.perms.diplo ? 'Y' : 'N'} · Kick:${r.perms.kick ? 'Y' : 'N'} · Manage:${r.perms.manage ? 'Y' : 'N'}</span></div>
          <div class="flex-row">${f ? '<span class="text-gold">Founder</span>' : `<button class="btn small" onclick="moveRole(${i},-1)" ${i <= 1 ? 'disabled' : ''}>↑</button><button class="btn small" onclick="moveRole(${i},1)" ${i >= roles.length - 1 ? 'disabled' : ''}>↓</button><button class="btn small" onclick="editRole('${r.id}')">Edit</button><button class="btn danger small" onclick="deleteRole('${r.id}')">Delete</button>`}</div>
        </div>`;
      });
    }
    html += '<h3 style="margin-top:12px;">Member Role Assignments &amp; Kicking</h3>';
    for (const name in members) {
      const role = roles.find(r => r.id === members[name]), mine = name === state.playerMemberName;
      html += `<div class="list-item"><div><strong>${esc(name)}</strong> — <span class="text-gold">${role ? esc(role.name) : '?'}</span></div><div class="flex-row">
        ${canManage && !mine ? `<select data-m="${esc(name)}" onchange="changeMemberRole(this.dataset.m,this.value)">${roles.map(r => `<option value="${r.id}" ${r.id === members[name] ? 'selected' : ''}>${esc(r.name)}</option>`).join('')}</select>` : ''}
        ${canKick && !mine ? `<button class="btn danger small" data-m="${esc(name)}" onclick="kickMember(this.dataset.m)">Kick</button>` : ''}
      </div></div>`;
    }
    content = html;
  }

  const tabs = [
    ['overview', 'Alliance Overview'],
    ['diplomacy', 'Diplomacy' + (state.proposals.incoming.length ? ' (' + state.proposals.incoming.length + ')' : '')],
    ['members', 'Members'],
    ['recruitment', 'Recruitment']
  ];
  if (canEdit) tabs.push(['edit', 'Edit Alliance']);
  c.innerHTML = `<div class="sub-tabs">${tabs.map(([id, lbl]) => `<button class="sub-tab ${tab === id ? 'active' : ''}" onclick="setAllianceTab('${id}')">${lbl}</button>`).join('')}</div><div>${content}</div>`;
}

function linkifyNodes(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), nodes = [];
  while (w.nextNode()) nodes.push(w.currentNode);
  nodes.forEach(n => {
    if (n.parentElement && n.parentElement.closest('a')) return;
    const txt = n.nodeValue, re = /\bhttps?:\/\/[^\s<>"']*[^\s<>"'.,;:!?)]/gi;
    if (!re.test(txt)) return;
    re.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let last = 0, m;
    while ((m = re.exec(txt))) {
      frag.append(txt.slice(last, m.index));
      const a = document.createElement('a');
      a.href = m[0];
      a.textContent = m[0];
      frag.append(a);
      last = m.index + m[0].length;
    }
    frag.append(txt.slice(last));
    n.replaceWith(frag);
  });
}

function sanitizeHtml(html) {
  const t = document.createElement('template');
  t.innerHTML = html;
  linkifyNodes(t.content);
  const OK = new Set(['A', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'DEL', 'P', 'BR', 'DIV', 'SPAN', 'UL', 'OL', 'LI', 'H1', 'H2', 'H3', 'H4', 'HR', 'IMG', 'BLOCKQUOTE', 'FONT', 'CENTER']);
  t.content.querySelectorAll('*').forEach(el => {
    if (!OK.has(el.tagName)) {
      if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|LINK|META|FORM|SVG|TEXTAREA|INPUT|BUTTON)$/.test(el.tagName)) el.remove();
      else el.replaceWith(...el.childNodes);
      return;
    }
    const href = el.getAttribute('href'), src = el.getAttribute('src'), color = el.getAttribute('color'), st = el.getAttribute('style') || '';
    [...el.attributes].forEach(a => el.removeAttribute(a.name));
    if (el.tagName === 'A') {
      if (href && /^(https?:\/\/|mailto:)/i.test(href.trim())) {
        el.setAttribute('href', href.trim());
        el.setAttribute('target', '_blank');
        el.setAttribute('rel', 'noopener noreferrer');
      }
    }
    if (el.tagName === 'IMG') {
      if (src && /^(data:image\/(png|jpe?g|gif|webp);base64,|https:\/\/)/i.test(src)) el.setAttribute('src', src);
      else el.remove();
    }
    if (el.tagName === 'FONT' && color && /^#?[0-9a-z]{3,20}$/i.test(color)) el.setAttribute('color', color);
    const keep = [];
    st.split(';').forEach(p => {
      const i = p.indexOf(':');
      if (i < 0) return;
      const k = p.slice(0, i).trim().toLowerCase(), v = p.slice(i + 1).trim();
      if ((k === 'text-align' && /^(left|center|right|justify)$/.test(v)) || (k === 'color' && /^(#[0-9a-f]{3,8}|rgb\([\d\s,]+\)|[a-z]+)$/i.test(v))) {
        keep.push(k + ':' + v);
      }
    });
    if (keep.length) el.setAttribute('style', keep.join(';'));
  });
  const d = document.createElement('div');
  d.appendChild(t.content);
  return d.innerHTML;
}

function formatDoc(cmd, val) { document.getElementById('alliance-desc-editor').focus(); document.execCommand(cmd, false, val || null); }
let alliSel = null;
function saveAlliSel() {
  const s = getSelection(), ed = document.getElementById('alliance-desc-editor');
  if (s.rangeCount && ed && ed.contains(s.getRangeAt(0).commonAncestorContainer)) alliSel = s.getRangeAt(0).cloneRange();
}
function restoreAlliSel() {
  const ed = document.getElementById('alliance-desc-editor');
  ed.focus();
  if (alliSel) { const s = getSelection(); s.removeAllRanges(); s.addRange(alliSel); }
}
async function insertAlliLink() {
  saveAlliSel();
  const url = await askName('Link address:', 'https://');
  if (!url) return;
  let u = url.trim();
  if (!/^(https?:\/\/|mailto:)/i.test(u)) u = 'https://' + u;
  restoreAlliSel();
  if (getSelection().isCollapsed) document.execCommand('insertHTML', false, `<a href="${esc(u)}">${esc(u)}</a>`);
  else document.execCommand('createLink', false, u);
}
function insertAlliImage(inp) {
  const f = inp.files[0];
  inp.value = '';
  if (!f) return;
  if (!/^image\//.test(f.type)) return gameWarn('Pick an image file.');
  saveAlliSel();
  const rd = new FileReader();
  rd.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 640 / Math.max(im.width, im.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(im.width * k);
      cv.height = Math.round(im.height * k);
      cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
      const url = cv.toDataURL('image/jpeg', 0.75);
      if (url.length > 400000) return gameWarn('Image is too big, even after shrinking.');
      restoreAlliSel();
      document.execCommand('insertImage', false, url);
    };
    im.src = rd.result;
  };
  rd.readAsDataURL(f);
}
function toggleSource() {
  const ed = document.getElementById('alliance-desc-editor'), src = document.getElementById('alliance-desc-source');
  if (src.style.display === 'none') { src.value = ed.innerHTML; ed.style.display = 'none'; src.style.display = 'block'; }
  else { ed.innerHTML = src.value; src.style.display = 'none'; ed.style.display = 'block'; }
}
function viewAllianceProfile(aid) {
  const al = getAlliance(aid), mc = Object.keys(al.memberRoles || {}).length || al.members?.length || 0;
  document.getElementById('town-menu-title').textContent = `[${al.ticker}] ${al.name}`;
  document.getElementById('town-menu-body').innerHTML = `<div class="list-item" style="flex-direction:column;align-items:flex-start;"><strong style="color:${al.color};">[${esc(al.ticker)}] ${esc(al.name)}</strong><span class="text-muted">Members: ${mc} | Recruitment: ${al.recruitOpen ? 'Open' : 'Invite Only'}</span></div><div class="alli-desc" style="background:#1a1a1a;border:1px solid #333;padding:10px;">${sanitizeHtml(al.desc || '<span class="text-muted">No profile set.</span>')}</div>`;
  document.getElementById('town-menu-modal').classList.add('active');
}
function linkifyEditorNow() { const ed = document.getElementById('alliance-desc-editor'); if (!ed) return; linkifyNodes(ed); ed.focus(); }
async function insertAlliImgUrl() {
  saveAlliSel();
  const url = await askName('Image URL (https://...):', 'https://');
  if (!url) return;
  const u = /^https?:\/\//i.test(url.trim()) ? url.trim() : 'https://' + url.trim();
  restoreAlliSel();
  document.execCommand('insertImage', false, u);
}

function saveAllianceProfile() {
  if (!hasPerm('manage')) return showToast('No permission.', 'red');
  const me = state.alliances[state.playerAllianceId];
  const name = document.getElementById('edit-alli-name').value.trim();
  const ticker = document.getElementById('edit-alli-ticker').value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
  const color = document.getElementById('edit-alli-color').value;
  const ed = document.getElementById('alliance-desc-editor'), src = document.getElementById('alliance-desc-source');
  if (!name || !ticker) return showToast('Name and ticker required.', 'red');
  me.name = name.slice(0, 30);
  me.ticker = ticker.slice(0, 4);
  me.color = color;
  me.desc = sanitizeHtml(src.style.display === 'block' ? src.value : ed.innerHTML);
  if (document.activeElement) document.activeElement.blur();
  window.MP?.syncAlliance(me);
  addLog('Alliance profile updated.', 'gold');
  renderAll();
}
function toggleRecruitOpen() {
  if (!hasPerm('manage')) return;
  const me = state.alliances[state.playerAllianceId];
  me.recruitOpen = !me.recruitOpen;
  window.MP?.syncAlliance(me);
  renderAll();
}
function saveRecruitMsg() {
  if (!hasPerm('manage')) return;
  const me = state.alliances[state.playerAllianceId];
  me.recruitMsg = document.getElementById('recruit-msg-input').value.trim();
  window.MP?.syncAlliance(me);
  addLog('Updated recruitment notice.', 'gold');
  renderAll();
}
function cancelProposal(id) {
  state.proposals.outgoing = state.proposals.outgoing.filter(p => p.id !== id);
  window.MP?.diplomacyAction('cancel_proposal', { id });
  addLog('Proposal cancelled.', 'gold');
  renderAll();
}
function inviteMember() {
  if (!hasPerm('invite')) return showToast('No permission.', 'red');
  const name = document.getElementById('invite-name').value.trim(), roleId = document.getElementById('invite-role').value;
  if (!name) return;
  const me = state.alliances[state.playerAllianceId];
  if (me.memberRoles[name]) return showToast('Already a member.', 'red');
  if (me.pendingInvites.some(i => i.name.toLowerCase() === name.toLowerCase())) return showToast('Already invited.', 'red');
  me.pendingInvites.push({ name, roleId });
  me._lastInvited = name;
  me._lastInviteRole = roleId;
  window.MP?.syncAlliance(me);
  addLog(`Sent alliance invite to ${name}.`, 'green');
  renderAll();
}
function cancelInvite(i) {
  const me = state.alliances[state.playerAllianceId];
  me.pendingInvites.splice(i, 1);
  window.MP?.syncAlliance(me);
  renderAll();
}
function changeMemberRole(name, roleId) {
  if (!hasPerm('manage')) return;
  const me = state.alliances[state.playerAllianceId];
  me.memberRoles[name] = roleId;
  window.MP?.syncAlliance(me);
  renderAll();
}
function kickMember(name) {
  if (!hasPerm('kick')) return showToast('No permission.', 'red');
  const me = state.alliances[state.playerAllianceId];
  delete me.memberRoles[name];
  me._lastKicked = name;
  window.MP?.syncAlliance(me);
  addLog(`Kicked ${name}.`, 'red');
  renderAll();
}
function createRole() {
  if (!hasPerm('manage')) return;
  const r = { id: 'r' + (nextRoleId++), name: 'New Role', perms: { invite: false, diplo: false, kick: false, manage: false } };
  state.alliances[state.playerAllianceId].roles.push(r);
  editRole(r.id);
}
function moveRole(i, dir) {
  if (!hasPerm('manage')) return;
  const roles = state.alliances[state.playerAllianceId].roles, j = i + dir;
  if (i <= 0 || j <= 0 || j >= roles.length) return;
  [roles[i], roles[j]] = [roles[j], roles[i]];
  window.MP?.syncAlliance(state.alliances[state.playerAllianceId]);
  renderAll();
}
function deleteRole(id) {
  if (!hasPerm('manage') || id === 'r1') return;
  const me = state.alliances[state.playerAllianceId];
  if (me.roles.length <= 2) return showToast('Keep at least one non-Founder role.', 'red');
  const fallback = me.roles.find(r => r.id !== id && r.id !== 'r1') || me.roles[0];
  for (const m in me.memberRoles) if (me.memberRoles[m] === id) me.memberRoles[m] = fallback.id;
  me.roles = me.roles.filter(r => r.id !== id);
  window.MP?.syncAlliance(me);
  renderAll();
}
function editRole(id) {
  editingRoleId = id;
  const r = state.alliances[state.playerAllianceId].roles.find(x => x.id === id);
  document.getElementById('role-modal-name').value = r.name;
  ['invite', 'diplo', 'kick', 'manage'].forEach(p => { document.getElementById('perm-' + p).checked = r.perms[p]; });
  document.getElementById('role-modal').classList.add('active');
}
function saveRole() {
  if (!hasPerm('manage')) return showToast('No permission.', 'red');
  const r = state.alliances[state.playerAllianceId].roles.find(x => x.id === editingRoleId);
  if (!r) return;
  r.name = document.getElementById('role-modal-name').value.trim() || 'Role';
  ['invite', 'diplo', 'kick', 'manage'].forEach(p => { r.perms[p] = document.getElementById('perm-' + p).checked; });
  window.MP?.syncAlliance(state.alliances[state.playerAllianceId]);
  closeModal('role-modal');
  renderAll();
}

// ============================================================================
// WORLD MAP (Strategic & Area SVG + Province Overlay + Pan/Zoom)
// ============================================================================
function syncMapTabs() {
  document.getElementById('map-tab-area').className = 'btn ' + (state.mapTab === 'area' ? 'primary' : '');
  document.getElementById('map-tab-strategic').className = 'btn ' + (state.mapTab === 'strategic' ? 'primary' : '');
}
function setMapTab(tab) { state.mapTab = tab; syncMapTabs(); renderMap(); }
function syncDotsBtn() {
  const b = document.getElementById('map-dots-btn');
  b.textContent = state.showDots ? 'Hide Cities' : 'Show Cities';
  b.className = 'btn' + (state.showDots ? ' primary' : '');
}
function toggleDots() { state.showDots = !state.showDots; syncDotsBtn(); renderMap(); }
function cityColor(c) {
  if (!c.allianceId) return c.playerColor || (c.isPlayer ? (state.playerColor || '#eab308') : '#9ca3af');
  if (c.remote) return getAlliance(c.allianceId).color;
  return c.isPlayer ? getAlliance(c.allianceId).color : RELATIONS[relationBetween(state.playerAllianceId, c.allianceId)].color;
}

let areaSvgCache = null;
let landD = null;
function landPath() {
  if (!landD) landD = LAND_PTS.map(a => { let s = 'M'; for (let i = 0; i < a.length; i += 2) s += (i ? 'L' : '') + a[i] + ',' + a[i + 1]; return s + 'Z'; }).join('');
  return landD;
}
function buildScene(svg, mk, strat) {
  let defs = svg.querySelector('defs');
  if (!defs) { defs = mk('defs', {}); svg.appendChild(defs); }
  const sfx = strat ? 's' : '';
  const sg = mk('radialGradient', { id: 'seaG' + sfx, cx: '50%', cy: '45%', r: '75%' });
  [['0', '#14436f'], ['.55', '#0a1d3a'], ['1', '#050f20']].forEach(([o, c]) => sg.appendChild(mk('stop', { offset: o, 'stop-color': c })));
  defs.appendChild(sg);
  const cp = mk('clipPath', { id: 'landclip' + sfx });
  cp.appendChild(mk('path', { d: landPath(), 'clip-rule': 'evenodd' }));
  defs.appendChild(cp);
  svg.appendChild(mk('rect', { x: 0, y: 0, width: REF_W, height: REF_H, fill: 'url(#seaG' + sfx + ')' }));
  let gd = '';
  for (let x = 0; x <= REF_W; x += 108) gd += `M${x} 0V${REF_H}`;
  for (let y = 0; y <= REF_H; y += 108) gd += `M0 ${y}H${REF_W}`;
  svg.appendChild(mk('path', { d: gd, fill: 'none', stroke: '#5ea0e0', 'stroke-opacity': 0.07, 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }));
  [[28, 0.07], [16, 0.1], [7, 0.16]].forEach(([w, o]) => svg.appendChild(mk('path', { d: landPath(), fill: 'none', stroke: '#2f78c4', 'stroke-opacity': o, 'stroke-width': w, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' })));
  svg.appendChild(mk('path', { d: landPath(), 'fill-rule': 'evenodd', fill: strat ? '#243b2a' : '#16231b' }));
  const g = mk('g', { 'clip-path': 'url(#landclip' + sfx + ')' });
  MAP_REGIONS.forEach(rg => g.appendChild(mk('polygon', { points: ptsStr(rg.pts), fill: rg.h !== undefined ? `hsl(${rg.h},${strat ? 42 : 34}%,${strat ? 33 : 20}%)` : 'rgba(0,0,0,0)', stroke: strat ? '#f0e2a8' : '#cdb877', 'stroke-width': strat ? 0.9 : 1.2, 'stroke-opacity': 0.85, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' })));
  svg.appendChild(g);
  svg.appendChild(mk('path', { d: landPath(), 'fill-rule': 'evenodd', fill: 'none', stroke: '#7fbcff', 'stroke-width': strat ? 1.2 : 1.6, 'stroke-opacity': 0.9, 'stroke-linejoin': 'round', 'vector-effect': 'non-scaling-stroke' }));
  if (window.EF_MAP && window.EF_MAP.compass) {
    const [cx, cy, r] = window.EF_MAP.compass;
    const c = mk('g', { transform: `translate(${cx} ${cy})`, opacity: 0.8, 'pointer-events': 'none' });
    c.appendChild(mk('circle', { r, fill: 'none', stroke: '#cdb877', 'stroke-width': 1, 'vector-effect': 'non-scaling-stroke' }));
    c.appendChild(mk('circle', { r: r * 0.72, fill: 'none', stroke: '#cdb877', 'stroke-width': 0.6, 'stroke-dasharray': '2 3', 'vector-effect': 'non-scaling-stroke' }));
    c.appendChild(mk('path', { d: `M0 ${-r * 1.25}L${r * 0.16} 0L0 ${r * 1.25}L${-r * 0.16} 0Z M${-r * 1.25} 0L0 ${-r * 0.16}L${r * 1.25} 0L0 ${r * 0.16}Z`, fill: '#cdb877', 'fill-opacity': 0.55, stroke: '#cdb877', 'stroke-width': 0.8, 'vector-effect': 'non-scaling-stroke' }));
    const n = mk('text', { y: -r * 1.35, 'text-anchor': 'middle', 'font-size': r * 0.5, fill: '#fff6d8', 'font-family': 'Georgia,serif', 'font-weight': 'bold' });
    n.textContent = 'N';
    c.appendChild(n);
    svg.appendChild(c);
  }
}
function addLabels(svg, mk, strat) {
  const g = mk('g', { class: 'map-lbls', 'font-family': 'Georgia,serif', 'text-anchor': 'middle', 'pointer-events': 'none' }), k = strat ? 1.5 : 0.65;
  MAP_REGIONS.forEach(r => {
    if (!r.name || r.lx === undefined) return;
    const t = mk('text', { x: r.lx, y: r.ly, 'font-size': r.fs * k, fill: '#fff6d8', 'fill-opacity': 0.95, stroke: '#000', 'stroke-width': r.fs * k * 0.22, 'paint-order': 'stroke', 'letter-spacing': r.fs * k * 0.1, 'font-weight': 'bold' });
    t.textContent = r.name;
    g.appendChild(t);
  });
  (window.EF_MAP ? window.EF_MAP.seas : []).forEach(s => {
    const t = mk('text', { x: s.x, y: s.y, 'font-size': s.s * (strat ? 1.4 : 0.7), fill: '#9cc9ff', 'fill-opacity': 0.8, 'font-style': 'italic', 'letter-spacing': s.s * 0.25 * (strat ? 1.4 : 0.7), stroke: '#02101f', 'stroke-width': s.s * 0.15, 'paint-order': 'stroke' });
    t.textContent = s.n;
    g.appendChild(t);
  });
  svg.appendChild(g);
}
function riverRibbonPath(pts, wStart, wEnd) {
  const left = [], right = [], n = pts.length - 1;
  if (n < 1) return '';
  for (let i = 0; i <= n; i++) {
    const prev = pts[Math.max(0, i - 1)], next = pts[Math.min(n, i + 1)];
    let tx = next[0] - prev[0], ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const nx = -ty, ny = tx;
    const t = i / n, hw = wStart + (wEnd - wStart) * Math.pow(t, 1.25);
    left.push((pts[i][0] + nx * hw).toFixed(2) + ',' + (pts[i][1] + ny * hw).toFixed(2));
    right.push((pts[i][0] - nx * hw).toFixed(2) + ',' + (pts[i][1] - ny * hw).toFixed(2));
  }
  return 'M' + left.join(' L') + ' L' + right.reverse().join(' L') + ' Z';
}
function appendRivers(svg, mk, strat) {
  const chaikin = (p, n) => {
    for (let k = 0; k < n; k++) {
      const o = [p[0]];
      for (let i = 0; i < p.length - 1; i++) {
        const a = p[i], b = p[i + 1];
        o.push([a[0] * 0.75 + b[0] * 0.25, a[1] * 0.75 + b[1] * 0.25], [a[0] * 0.25 + b[0] * 0.75, a[1] * 0.25 + b[1] * 0.75]);
      }
      o.push(p[p.length - 1]);
      p = o;
    }
    return p;
  };
  RIVERS.forEach(rv => {
    const raw = rv.cells.map(([x, y]) => { const [px, py] = cellToPx(x, y); return [px + CELL / 2, py + CELL / 2]; });
    if (rv.seaMouth) {
      const [sx, sy] = cellToPx(rv.seaMouth[0], rv.seaMouth[1]);
      raw.push([(raw[raw.length - 1][0] + sx + CELL / 2) / 2, (raw[raw.length - 1][1] + sy + CELL / 2) / 2]);
    }
    let pts = chaikin(raw, 2);
    pts = pts.filter((p, i) => i === 0 || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.4);
    const d = riverRibbonPath(pts, strat ? 0.4 : 0.45, rv.tributary ? (strat ? 1.15 : 1.45) : (strat ? 1.6 : 2.2));
    if (!d) return;
    svg.appendChild(mk('path', { d, fill: '#14436f', stroke: '#5da2e0', 'stroke-width': strat ? 0.4 : 0.55, 'stroke-opacity': 0.7, 'stroke-linejoin': 'round' }));
  });
}
function buildStratSvg() {
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${REF_W} ${REF_H}`);
  svg.setAttribute('width', REF_W);
  svg.setAttribute('height', REF_H);
  const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  buildScene(svg, mk, true);
  appendRivers(svg, mk, true);
  addLabels(svg, mk, true);
  return svg;
}
function buildAreaSvg() {
  if (areaSvgCache) return areaSvgCache;
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'map-svg-overlay');
  svg.setAttribute('viewBox', `0 0 ${REF_W} ${REF_H}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  const mk = (tag, attrs) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const defs = mk('defs', {}), pat = mk('pattern', { id: 'gridp', x: GRID_OX, y: 0, width: CELL, height: CELL, patternUnits: 'userSpaceOnUse' });
  pat.appendChild(mk('path', { d: `M${CELL} 0 L0 0 L0 ${CELL}`, fill: 'none', stroke: '#fff', 'stroke-opacity': 0.18, 'stroke-width': 0.12 }));
  defs.appendChild(pat);
  svg.appendChild(defs);
  buildScene(svg, mk, false);
  appendRivers(svg, mk, false);
  addLabels(svg, mk, false);
  svg.appendChild(mk('rect', { class: 'grid-rect', x: 0, y: 0, width: REF_W, height: REF_H, fill: 'url(#gridp)', opacity: 0, 'pointer-events': 'none' }));
  const [ox, oy] = cellToPx(0, 0);
  svg.appendChild(mk('rect', { x: ox, y: oy, width: CELL, height: CELL, fill: 'none', stroke: '#eab308', 'stroke-width': 1.5, 'vector-effect': 'non-scaling-stroke', 'stroke-dasharray': '3 2' }));
  areaSvgCache = svg;
  return svg;
}
function mapLimits() {
  const map = document.getElementById('map-container'), { w, h } = state.mapNat;
  const minZ = Math.max(map.clientWidth / w, map.clientHeight / h);
  return { minZ, maxZ: minZ * 100 };
}
function clampPan() {
  const map = document.getElementById('map-container'), v = state.mapView, { w, h } = state.mapNat, cw = map.clientWidth, ch = map.clientHeight;
  if (!cw) return;
  const { minZ, maxZ } = mapLimits();
  v.zoom = Math.max(minZ, Math.min(maxZ, v.zoom));
  v.panX = Math.min(0, Math.max(cw - w * v.zoom, v.panX));
  v.panY = Math.min(0, Math.max(ch - h * v.zoom, v.panY));
}
function centerOnCell(x, y, zoom) {
  if (state.mapTab !== 'area') setMapTab('area');
  const map = document.getElementById('map-container');
  if (!map.clientWidth) return;
  const v = state.mapView, { w, h } = state.mapNat;
  if (zoom) v.zoom = zoom;
  const [px, py] = cellToPx(x, y);
  v.panX = map.clientWidth / 2 - ((px + CELL / 2) / REF_W * w) * v.zoom;
  v.panY = map.clientHeight / 2 - ((py + CELL / 2) / REF_H * h) * v.zoom;
  clampPan();
  applyMapTransform();
}
function centerOnCity(c) {
  c = (c && c.id) ? c : activeCity();
  if (c) centerOnCell(c.x, c.y);
  else centerOnCell(0, 0);
}
function initAreaView() {
  const map = document.getElementById('map-container');
  if (!map.clientWidth || state.mapView.initialized) return;
  state.mapView.zoom = mapLimits().minZ * 2.2;
  state.mapView.initialized = true;
  centerOnCity();
}
function cellPct(x, y) {
  const [px, py] = cellToPx(x, y);
  return { l: px / REF_W * 100, t: py / REF_H * 100, w: CELL / REF_W * 100, h: CELL / REF_H * 100 };
}

function renderMap() {
  if (!document.getElementById('view-map').classList.contains('active')) return;
  const map = document.getElementById('map-container'), hint = document.getElementById('map-hint');
  map.innerHTML = '';
  const all = allCities();

  if (state.mapTab === 'strategic') {
    map.className = 'map-container strategic-mode';
    hint.textContent = 'Strategical map. Tap anywhere to open the Area Map at that spot, then zoom in and out.';
    document.getElementById('map-coords').textContent = 'Square: -';
    const wrap = document.createElement('div');
    wrap.className = 'strat-wrap';
    wrap.style.cursor = 'pointer';
    wrap.appendChild(buildStratSvg());
    if (state.showDots) {
      all.forEach(c => {
        const p = cellPct(c.x, c.y), d = document.createElement('div');
        d.className = 'strat-dot';
        d.style.left = (p.l + p.w / 2) + '%';
        d.style.top = (p.t + p.h / 2) + '%';
        d.style.background = cityColor(c);
        wrap.appendChild(d);
      });
    }
    wrap.onclick = e => {
      const r = wrap.getBoundingClientRect();
      const c = pxToCell((e.clientX - r.left) / r.width * REF_W, (e.clientY - r.top) / r.height * REF_H);
      if (!c) return;
      setMapTab('area');
      centerOnCell(c.x, c.y, mapLimits().minZ * 10);
    };
    map.appendChild(wrap);
    return;
  }

  map.className = 'map-container';
  map.style.background = '#0a1d3a';
  hint.textContent = 'Drag to move. Scroll to zoom (all the way down to one square). Click a square for actions. Gold dashed square = (0, 0), the centre.';
  const inner = document.createElement('div');
  inner.className = 'map-inner';
  inner.id = 'map-inner';
  inner.style.width = state.mapNat.w + 'px';
  inner.style.height = state.mapNat.h + 'px';
  inner.appendChild(buildAreaSvg());
  const hl = document.createElement('div');
  hl.id = 'cell-hl';
  inner.appendChild(hl);

  (function drawProvinces() {
    const NS = 'http://www.w3.org/2000/svg', psvg = document.createElementNS(NS, 'svg');
    psvg.setAttribute('class', 'prov-svg');
    psvg.setAttribute('viewBox', `0 0 ${REF_W} ${REF_H}`);
    psvg.setAttribute('preserveAspectRatio', 'none');
    all.forEach(c => {
      const col = cityColor(c), owned = new Set();
      let fillD = '', edgeD = '';
      for (let dx = -TERR_R; dx <= TERR_R; dx++) {
        for (let dy = -TERR_R; dy <= TERR_R; dy++) {
          const gx = c.x + dx, gy = c.y + dy;
          if (inGrid(gx, gy) && provinceOwner(gx, gy)?.id === c.id) owned.add(gx + ',' + gy);
        }
      }
      owned.forEach(k => {
        const [gx, gy] = k.split(',').map(Number), [px, py] = cellToPx(gx, gy);
        fillD += `M${px},${py}h${CELL}v${CELL}h-${CELL}Z`;
        if (!owned.has(gx + ',' + (gy + 1))) edgeD += `M${px},${py}h${CELL}`;
        if (!owned.has(gx + ',' + (gy - 1))) edgeD += `M${px},${py + CELL}h${CELL}`;
        if (!owned.has((gx - 1) + ',' + gy)) edgeD += `M${px},${py}v${CELL}`;
        if (!owned.has((gx + 1) + ',' + gy)) edgeD += `M${px + CELL},${py}v${CELL}`;
      });
      if (fillD) { const pf = document.createElementNS(NS, 'path'); pf.setAttribute('d', fillD); pf.setAttribute('fill', col); pf.setAttribute('fill-opacity', '.16'); psvg.appendChild(pf); }
      if (edgeD) { const pe = document.createElementNS(NS, 'path'); pe.setAttribute('d', edgeD); pe.setAttribute('fill', 'none'); pe.setAttribute('stroke', col); pe.setAttribute('stroke-width', '1.6'); pe.setAttribute('stroke-dasharray', '3 2'); pe.setAttribute('vector-effect', 'non-scaling-stroke'); psvg.appendChild(pe); }
    });
    inner.appendChild(psvg);
  })();

  if (state.showDots) {
    all.forEach(c => {
      const p = cellPct(c.x, c.y), el = document.createElement('div');
      el.className = 'city-cell';
      el.style.left = p.l + '%';
      el.style.top = p.t + '%';
      el.style.width = p.w + '%';
      el.style.height = p.h + '%';
      el.style.background = cityColor(c);
      if (c.isPlayer) el.style.outline = 'calc(1.5px*var(--inv,1)) solid #fde047';
      const lbl = document.createElement('div');
      lbl.className = 'city-label';
      lbl.textContent = c.name + (c.ownerName ? ` (${c.ownerName})` : '');
      el.appendChild(lbl);
      inner.appendChild(el);

      (c.towns || []).forEach(tw => {
        const tp = cellPct(tw.x, tw.y), te = document.createElement('div');
        te.className = 'town-cell';
        te.style.left = (tp.l + tp.w * 0.18) + '%';
        te.style.top = (tp.t + tp.h * 0.18) + '%';
        te.style.width = (tp.w * 0.64) + '%';
        te.style.height = (tp.h * 0.64) + '%';
        te.style.background = cityColor(c);
        const tl = document.createElement('div');
        tl.className = 'town-label';
        tl.textContent = tw.name + (tw.jets ? ` ✈️${tw.jets}` : '');
        te.appendChild(tl);
        inner.appendChild(te);
      });
    });
  }

  map.appendChild(inner);
  initAreaView();
  clampPan();
  applyMapTransform();
}

function applyMapTransform() {
  const inner = document.getElementById('map-inner');
  if (!inner) return;
  const v = state.mapView, minZ = mapLimits().minZ;
  inner.style.transform = `translate(${v.panX}px,${v.panY}px) scale(${v.zoom})`;
  inner.style.setProperty('--inv', 1 / v.zoom);
  const g = inner.querySelector('.grid-rect');
  if (g) g.setAttribute('opacity', v.zoom > minZ * 14 ? '1' : '0');
  inner.classList.toggle('labels-on', v.zoom > minZ * 14);
  const lb = inner.querySelector('.map-lbls');
  if (lb) lb.style.opacity = v.zoom > minZ * 9 ? '0' : '1';
}

const panState = { dragging: false, moved: false, startX: 0, startY: 0, panXStart: 0, panYStart: 0, lastKey: '' };
const mapContainer = document.getElementById('map-container');

function cellFromEvent(e) {
  const rect = mapContainer.getBoundingClientRect(), v = state.mapView, { w, h } = state.mapNat;
  return pxToCell(((e.clientX - rect.left - v.panX) / v.zoom) * REF_W / w, ((e.clientY - rect.top - v.panY) / v.zoom) * REF_H / h);
}

function hoverCell(e) {
  const c = cellFromEvent(e), hl = document.getElementById('cell-hl'), out = document.getElementById('map-coords');
  if (!c) { if (hl) hl.style.display = 'none'; out.textContent = 'Square: -'; panState.lastKey = ''; return; }
  const key = c.x + ',' + c.y;
  if (key === panState.lastKey) return;
  panState.lastKey = key;
  if (hl) {
    const p = cellPct(c.x, c.y);
    hl.style.display = 'block';
    hl.style.left = p.l + '%';
    hl.style.top = p.t + '%';
    hl.style.width = p.w + '%';
    hl.style.height = p.h + '%';
  }
  const t = terrainAt(c.x, c.y), rg = regionAt(c.x, c.y), city = cityAt(c.x, c.y), st = subTownAt(c.x, c.y), to = provinceOwner(c.x, c.y);
  out.innerHTML = esc(`Square (${c.x}, ${c.y}) - ${{ land: 'Land', river: 'River', sea: 'Sea', void: '-' }[t]}${rg && rg.name ? ' - ' + rg.name : ''}${city ? ' - City: ' + city.name : st ? ' - Town: ' + st.name : ''}`)
    + (to ? `<br><span style="color:${cityColor(to)};">${esc(provinceName(to))} [${esc(cityTag(to))}] (7x7 Province)</span>` : '');
}

mapContainer.addEventListener('pointerdown', e => {
  if (state.mapTab !== 'area' || e.button !== 0) return;
  panState.dragging = true;
  panState.moved = false;
  panState.startX = e.clientX;
  panState.startY = e.clientY;
  panState.panXStart = state.mapView.panX;
  panState.panYStart = state.mapView.panY;
  try { mapContainer.setPointerCapture(e.pointerId); } catch (_) {}
});
mapContainer.addEventListener('pointermove', e => {
  if (state.mapTab !== 'area') return;
  if (!panState.dragging) { hoverCell(e); return; }
  const dx = e.clientX - panState.startX, dy = e.clientY - panState.startY;
  if (Math.abs(dx) + Math.abs(dy) > 5) panState.moved = true;
  if (!panState.moved) return;
  state.mapView.panX = panState.panXStart + dx;
  state.mapView.panY = panState.panYStart + dy;
  clampPan();
  applyMapTransform();
});
mapContainer.addEventListener('pointerup', e => {
  if (!panState.dragging) return;
  panState.dragging = false;
  try { mapContainer.releasePointerCapture(e.pointerId); } catch (_) {}
  if (!panState.moved) { const c = cellFromEvent(e); if (c) openCellMenu(c.x, c.y); }
  panState.moved = false;
});
mapContainer.addEventListener('pointercancel', () => { panState.dragging = false; panState.moved = false; });
mapContainer.addEventListener('wheel', e => {
  if (state.mapTab !== 'area') return;
  e.preventDefault();
  const rect = mapContainer.getBoundingClientRect(), mx = e.clientX - rect.left, my = e.clientY - rect.top, v = state.mapView;
  const L = mapLimits(), nz = Math.max(L.minZ, Math.min(L.maxZ, v.zoom * (e.deltaY < 0 ? 1.25 : 0.8)));
  const wx = (mx - v.panX) / v.zoom, wy = (my - v.panY) / v.zoom;
  v.zoom = nz;
  v.panX = mx - wx * nz;
  v.panY = my - wy * nz;
  clampPan();
  applyMapTransform();
  panState.lastKey = '';
}, { passive: false });
window.addEventListener('resize', () => {
  if (state.mapTab === 'area' && document.getElementById('view-map').classList.contains('active')) {
    clampPan();
    applyMapTransform();
  }
});

// ---- Square menu & Founding ----
function openCellMenu(x, y) {
  const c = cityAt(x, y);
  if (c) return openTownMenu(c.id);
  const st = subTownAt(x, y);
  if (st) return openSubTownMenu(st.id);
  const t = terrainAt(x, y), rg = regionAt(x, y), me = activeCity(), po = provinceOwner(x, y);
  if (!me) return;
  const d = Math.round(Math.hypot(x - me.x, y - me.y)), wd = waterDist(x, y), cost = 1000 * state.cities.length;
  document.getElementById('town-menu-title').textContent = `Square (${x}, ${y})`;
  const tl = { land: 'Land', river: 'River', sea: 'Sea', void: 'Outside the map' }[t];
  let h = `<div class="list-item" style="flex-direction:column;align-items:flex-start;font-size:11px;">
    <span>Terrain: <strong>${tl}</strong>${t === 'river' ? ' - naval units can sail here' : t === 'sea' ? ' - open water' : ''}</span>
    <span>Region: ${rg ? esc(rg.name || 'Unnamed region') : '-'}</span>
    <span>Province: ${po ? esc(provinceName(po)) + ' [' + esc(cityTag(po)) + ']' : 'Unclaimed'}</span>
    <span>${t === 'land' ? `Nearest water: ${wd} square${wd === 1 ? '' : 's'} · ` : ''}${d} squares from ${esc(me.name)}</span></div>`;
  const estCity = state.cities.find(cc => cheb(cc, x, y) <= TERR_R && !canEstablishAt(cc, x, y));
  const myProv = state.cities.find(cc => cheb(cc, x, y) <= TERR_R);
  if (t === 'land' && (estCity || myProv)) {
    const c0 = estCity || myProv, full = (c0.towns || []).length >= MAX_PROVINCE_TOWNS;
    const why2 = estCity ? (full ? `Max ${MAX_PROVINCE_TOWNS} towns in province` : '') : canEstablishAt(myProv, x, y);
    h += menuItem('🏘️', 'Establish Town in ' + esc(provinceName(c0)), why2 ? esc(why2) : 'Cost: 400g, 100 wood (7 town plots)', why2 ? '' : `cellAct('town',${x},${y},'${c0.id}')`);
  }
  let why = '';
  if (t === 'river' || t === 'sea') why = 'Cities cannot be built on water';
  else if (t === 'void') why = 'Outside the map';
  else if (po) why = esc('Inside ' + provinceName(po));
  else if (me.resources.gold < cost) why = `Needs ${cost} gold in ${esc(me.name)}`;
  h += menuItem('🏙️', 'Found a city here', why || `Cost ${cost}g, paid by ${esc(me.name)}`, why ? '' : `cellAct('found',${x},${y})`);
  h += menuItem('🎯', 'Center on this square', 'Move the view here', `cellAct('center',${x},${y})`);
  h += menuItem('🔎', 'Zoom to this square', 'Zoom all the way in', `cellAct('zoom',${x},${y})`);
  document.getElementById('town-menu-body').innerHTML = h;
  document.getElementById('town-menu-modal').classList.add('active');
}

function openSubTownMenu(townId) {
  const tw = subTownById(townId), parent = tw && townParentCity(tw);
  if (!tw || !parent) return;
  document.getElementById('town-menu-title').textContent = `${tw.name} (${provinceName(parent)})`;
  let h = `<div class="list-item" style="flex-direction:column;align-items:flex-start;font-size:11px;">
    <span>Square (${tw.x}, ${tw.y}) · Parent City: <strong>${esc(parent.name)}</strong> (${esc(cityOwnerLabel(parent))})</span>
    <span>Town Plots: ${tw.plots.filter(p => p).length}/7${townAirstripCap(tw) ? ` · Airstrip: ${tw.jets}/${townAirstripCap(tw)} jets` : ''}</span></div>`;
  if (parent.isPlayer) {
    h += menuItem('🏘️', 'Manage Town & Airstrip', 'Open its 7 plots and airstrip controls in Cities tab', `closeModal('town-menu-modal');state.activeCityIndex=state.cities.findIndex(c=>c.id==='${parent.id}');state.activeTownId='${tw.id}';showView('view-cities');renderAll();`);
    h += menuItem('✏️', 'Rename Town', 'Change this town name', `closeModal('town-menu-modal');renameSubTown('${tw.id}');`);
  }
  document.getElementById('town-menu-body').innerHTML = h;
  document.getElementById('town-menu-modal').classList.add('active');
}

function cellAct(a, x, y, cid) {
  closeModal('town-menu-modal');
  if (a === 'town') {
    const i = state.cities.findIndex(c => c.id === cid);
    if (i >= 0) state.activeCityIndex = i;
    return establishProvinceTown(x, y);
  }
  if (a === 'found') return foundCityAt(x, y);
  centerOnCell(x, y, a === 'zoom' ? mapLimits().minZ * 60 : undefined);
}

async function foundCityAt(x, y) {
  const cost = 1000 * state.cities.length, me = activeCity();
  if (!me) return;
  if (terrainAt(x, y) !== 'land' || cityAt(x, y)) return gameWarn('You cannot found a city on this square.');
  if (territoryOwner(x, y)) return gameWarn(`That square is inside ${territoryOwner(x, y).name}'s territory.`);
  if (me.resources.gold < cost) return gameWarn(`Not enough gold (${cost}g needed in ${me.name}).`);
  const name = await askName(`Name for the new city at (${x}, ${y}):`, `Colony ${state.cities.length + 1}`);
  if (!name) return;
  state.showDots = true;
  syncDotsBtn();
  await foundCity(name.slice(0, 30), x, y);
}

async function foundCity(name, x, y) {
  const cost = 1000 * state.cities.length, from = activeCity();
  if (!from) return;
  if (terrainAt(x, y) !== 'land' || cityAt(x, y) || territoryOwner(x, y)) return showToast('Invalid or claimed square.', 'red');
  if (from.resources.gold < cost) return showToast('Not enough gold.', 'red');

  const uid = state.playerUserId ? state.playerUserId.slice(0, 8) + '_' : '';
  const nc = makeTown('wc_' + uid + Date.now().toString(36) + '_' + state.cities.length, name, x, y, true, state.playerAllianceId, Date.now());
  nc.resources = { gold: 500, oil: 0, iron: 200, coal: 200, bauxite: 0, silica: 100, wood: 500 };
  nc.maxDef = nc.defense = 500;

  if (window.MP?.foundCityRemote) {
    const res = await window.MP.foundCityRemote(nc);
    if (!res?.ok) {
      return showToast(res?.error || 'Could not claim that square — another player may have founded there first.', 'red');
    }
  }

  from.resources.gold -= cost;
  state.cities.push(nc);
  if (state.playerAllianceId && state.alliances[state.playerAllianceId]) {
    state.alliances[state.playerAllianceId].members.push(nc.id);
  }
  addLog(`Founded "${name}" at (${x}, ${y}).`, 'green');
  renderAll();
}

function renderLogs() {
  const b = document.getElementById('log-box');
  b.innerHTML = state.logs.map(l => `<div class="log-entry ${l.type}">[T${l.turn}] ${esc(l.msg)}</div>`).join('');
  b.scrollTop = b.scrollHeight;
}

function coreRenderAll() {
  renderTopBar();
  renderCities();
  renderProduction();
  renderMilitary();
  renderTrades();
  renderResearch();
  renderAlliance();
  renderMap();
  renderLogs();
}

function renderAll() {
  coreRenderAll();
  if (typeof window.EF_AFTER_RENDER === 'function') window.EF_AFTER_RENDER();
}

// ============================================================================
// MAP POPUP MENU & DIPLOMATIC MISSIONS
// ============================================================================
function menuItem(icon, title, desc, js) {
  return `<div class="town-menu-item" ${js ? `onclick="${js}"` : ''}><strong>${icon} ${title}</strong><div class="text-muted">${desc}</div></div>`;
}

function openTownMenu(id) {
  const own = cityById(id), foe = state.otherCities.find(c => c.id === id), t = own || foe;
  if (!t) return;
  const me = activeCity();
  if (!me) return;
  const dist = Math.round(Math.hypot(t.x - me.x, t.y - me.y));
  document.getElementById('town-menu-title').textContent = t.name;
  let h = '';
  if (own) {
    const pop = townPopulation(own), troops = Object.values(own.troops).reduce((s, u) => s + u.count, 0);
    h += `<div class="list-item" style="flex-direction:column;align-items:flex-start;font-size:11px;"><span>Square (${own.x}, ${own.y}) · ${cityTerrainLabel(own)} · Pop ${pop.total}</span><span>Gold ${Math.floor(own.resources.gold)} · Units ${troops} · Plots ${own.plots.filter(p => p).length}/30</span></div>`;
    h += menuItem('🏛️', 'Manage this city', 'Switch to it and open City Management', `menuAct('switch','${id}')`);
    h += menuItem('⚔️', 'Launch attack from here', 'Switch to it and open the attack panel', `menuAct('attackFrom','${id}')`);
    h += menuItem('🏗️', 'Production', 'Open production for this city', `menuAct('prod','${id}')`);
    h += menuItem('🔬', 'Research', 'Open research for this city', `menuAct('research','${id}')`);
    h += menuItem('✏️', 'Rename', 'Change the name of this city', `menuAct('rename','${id}')`);
  } else {
    const rel = relationBetween(state.playerAllianceId, t.allianceId), ri = RELATIONS[rel], tr = me.troops;
    h += `<div class="list-item" style="flex-direction:column;align-items:flex-start;font-size:11px;"><span>Owner: ${esc(cityOwnerLabel(t))}</span>
      <span>Relation: <strong style="color:${ri.color};">${ri.name}</strong> — ${ri.desc}</span>
      <span>Square (${t.x}, ${t.y}) · ${cityTerrainLabel(t)} · Defense: ${Math.floor(t.defense)}/${t.maxDef} · Distance: ${dist} squares</span>
      <label style="margin-top:4px;">Acting from: <select onchange="state.activeCityIndex=+this.value;state.lastReport=null;renderAll();openTownMenu('${id}')">${state.cities.map((c, i) => `<option value="${i}" ${i === state.activeCityIndex ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label></div>`;
    h += !ri.attackable
      ? menuItem('🛡️', 'Protected by ' + ri.name, 'Cannot attack. Change relation in Alliance tab first.', '')
      : menuItem('⚔️', 'Launch attack', 'Open attack panel with this target', `menuAct('attack','${id}')`);
    h += `<div class="list-item" style="flex-direction:column;align-items:flex-start;font-size:11px;"><strong>Diplomatic units in ${esc(me.name)}</strong>
      <span>Spies ${tr.spy.count} · Thieves ${tr.thief.count}</span>
      <label>Send: <input type="number" id="dm-amt" value="1" min="1" style="width:55px;"> units</label></div>`;
    h += menuItem('🕵️', 'Spy mission', 'Success reveals every unit in that city', `dipMission('spy','${id}')`);
    h += menuItem('🗝️', 'Thief mission', 'Success steals resources and brings them home', `dipMission('thief','${id}')`);
    if (state.lastReport && state.lastReport.id === id) h = state.lastReport.html + h;
  }
  document.getElementById('town-menu-body').innerHTML = h;
  document.getElementById('town-menu-modal').classList.add('active');
}

function menuAct(a, id) {
  closeModal('town-menu-modal');
  state.lastReport = null;
  const i = state.cities.findIndex(c => c.id === id);
  if (i >= 0) state.activeCityIndex = i;
  if (a === 'rename') return renameCity(i);
  if (a === 'attack') {
    const t = state.otherCities.find(c => c.id === id);
    if (!t || !isAttackable(t.allianceId)) return showToast('Protected relation — change in Alliance tab first.', 'red');
    state.atk.target = id;
  }
  if (a === 'switch') showView('view-cities');
  else if (a === 'prod') showView('view-production');
  else if (a === 'research') showView('view-research');
  else { showView('view-military'); state.milTab = 'attack'; }
  renderAll();
}

async function dipMission(type, id) {
  const me = activeCity(), t = state.otherCities.find(c => c.id === id);
  if (!me || !t) return;
  const unit = UNITS[type];
  if (!unit) return;
  const n = Math.floor(+document.getElementById('dm-amt').value || 0);
  if (n < 1) return showToast('Enter how many units to send.', 'red');
  if (n > me.troops[type].count) return showToast(`You only have ${me.troops[type].count} ${unit.name} in ${me.name}.`, 'red');
  const rel = relationBetween(state.playerAllianceId, t.allianceId);
  if (type === 'thief') {
    if (!RELATIONS[rel].attackable) return showToast('Protected relation — you cannot steal from this city.', 'red');
    if (state.playerAllianceId && t.allianceId && rel !== 'war') {
      if (!(await askConfirm(`Stealing from [${cityTag(t)}] will declare WAR on them. Continue?`, 'Confirm Theft'))) return;
      if (!state.otherCities.find(c => c.id === id)) return;
      declareWarBetween(state.playerAllianceId, t.allianceId);
    }
  }
  const wtGuard = (t.towns || []).reduce((s, tw) => s + townWatchtowerBonus(tw) / 5, 0);
  const guards = t.troops.special.count + wtGuard;
  const chance = Math.max(0.1, Math.min(0.95, (type === 'spy' ? 0.6 : 0.45) + 0.08 * (n - 1) - 0.01 * guards));
  const ok = Math.random() < chance, pct = Math.round(chance * 100);
  let html = '';
  if (!ok) {
    me.troops[type].count -= n;
    addLog(`${me.name}: ${n} ${unit.name} were caught in ${t.name} and lost.`, 'red');
    html = `<div class="warning-box"><strong>${unit.name} mission FAILED</strong> (${pct}% chance). All ${n} sent units were caught.</div>`;
  } else if (type === 'spy') {
    const rows = Object.entries(t.troops).filter(([, v]) => v.count > 0).map(([k, v]) => `${UNITS[k].name}: <strong>${v.count}</strong>`);
    addLog(`${me.name}: spies reported on ${t.name}.`, 'green');
    html = `<div class="report-box"><strong>Spy report — ${esc(t.name)}</strong> (${pct}% chance, spies returned)<br>Defense: ${Math.floor(t.defense)}/${t.maxDef}<br>${rows.length ? rows.join('<br>') : 'No units stationed.'}</div>`;
  } else {
    const frac = Math.min(0.5, 0.04 * n), loot = [], stolenObj = {};
    for (const r in t.resources) {
      const amt = Math.floor(t.resources[r] * frac);
      if (amt > 0) { t.resources[r] -= amt; me.resources[r] += amt; stolenObj[r] = amt; loot.push(`${amt} ${r}`); }
    }
    window.MP?.combatAction('thief', t, { stolen: stolenObj });
    addLog(`${me.name}: thieves stole ${loot.join(', ') || 'nothing'} from ${t.name}.`, 'green');
    html = `<div class="report-box"><strong>Theft SUCCEEDED in ${esc(t.name)}</strong> (${pct}% chance, thieves returned home)<br>Stole ${Math.round(frac * 100)}% of each resource and delivered it to ${esc(me.name)}:<br>${loot.join(', ') || 'nothing'}</div>`;
  }
  state.lastReport = { id, html };
  renderAll();
  openTownMenu(id);
}

// ============================================================================
// ACTIONS
// ============================================================================
async function renameCity(i) {
  if (!state.cities[i]) return;
  const n = await askName('New city name:', state.cities[i].name);
  if (n && n.trim()) {
    state.cities[i].name = n.trim().slice(0, 30);
    addLog(`Renamed to ${state.cities[i].name}.`, 'gold');
    renderAll();
  }
}

function openFoundCityModal() {
  const me = activeCity();
  if (!me) return;
  const cost = 1000 * state.cities.length;
  if (me.resources.gold < cost) return showToast('Not enough gold in active city.', 'red');
  const v = findValidCell(me.x + 4, me.y, takenSet());
  document.getElementById('new-city-name').value = `Colony ${state.cities.length + 1}`;
  document.getElementById('new-city-x').value = v.x;
  document.getElementById('new-city-y').value = v.y;
  document.getElementById('found-city-cost-label').textContent = `Cost: ${cost}g`;
  document.getElementById('found-city-modal').classList.add('active');
}

async function confirmFoundCity() {
  const me = activeCity();
  if (!me) return;
  const name = document.getElementById('new-city-name').value.trim().slice(0, 30) || `Colony ${state.cities.length + 1}`;
  const x = Math.round(+document.getElementById('new-city-x').value), y = Math.round(+document.getElementById('new-city-y').value);
  if (!inGrid(x, y)) return showToast(`Coordinates must be X -${CX0}..${CX0} and Y -${CY0}..${CY0}.`, 'red');
  const t = terrainAt(x, y);
  if (t !== 'land') return showToast(t === 'void' ? 'Outside the map.' : 'You cannot build a city on water.', 'red');
  if (cityAt(x, y)) return showToast('That square already has a city.', 'red');
  if (territoryOwner(x, y)) return showToast(`That square is inside ${territoryOwner(x, y).name}'s territory.`, 'red');
  if (me.resources.gold < 1000 * state.cities.length) return showToast('Not enough gold.', 'red');
  closeModal('found-city-modal');
  await foundCity(name, x, y);
}

const TAX_COOLDOWN = 24;
function taxWait(c) { return c.taxChangedTurn === undefined ? 0 : Math.max(0, TAX_COOLDOWN - (state.turn - c.taxChangedTurn)); }
function adjustTax(d) {
  const c = activeCity();
  if (!c) return;
  const w = taxWait(c);
  if (w > 0) return showToast(`Taxes in ${c.name} can be changed again in ${w} turn${w === 1 ? '' : 's'}.`, 'red');
  const n = Math.max(0, Math.min(100, c.taxRate + d));
  if (n === c.taxRate) return;
  c.taxRate = n;
  c.taxChangedTurn = state.turn;
  addLog(`${c.name}: tax set to ${n}%. Next change possible in ${TAX_COOLDOWN} turns.`, 'gold');
  renderAll();
}

// ---- Construction ----
function openBuildModal(index) {
  const city = activeCity(), box = document.getElementById('build-modal-options');
  if (!city) return;
  box.innerHTML = Object.entries(BUILDINGS_DATA).map(([key, b]) => {
    const count = city.plots.filter(p => p && p.type === key).length;
    const techOk = !b.req || researched(city, b.req), limitOk = count < b.limit;
    const cost = getBuildingCost(key, 1), can = canPay(city, cost);
    const why = !techOk ? `Requires research: ${RESEARCH_DATA[b.req].name}` : !limitOk ? 'Limit reached' : !can ? 'Not enough resources' : '';
    return `<div class="list-item"><div class="list-item-info"><strong>${b.name}</strong><span class="text-muted">${b.desc}</span>
      <span class="text-muted">Cost: ${formatCost(cost)} | ${getBuildingTime(key, 1)}t | Built: ${count}/${b.limit}</span>
      ${why ? `<span class="text-red" style="font-size:10px;">${why}</span>` : ''}</div>
      <button class="btn primary" onclick="buildStructure(${index},'${key}')" ${why ? 'disabled' : ''}>Build</button></div>`;
  }).join('');
  document.getElementById('build-modal').classList.add('active');
}

function buildStructure(index, type) {
  const city = activeCity(), b = BUILDINGS_DATA[type];
  if (!city || city.plots[index]) return;
  if (b.req && !researched(city, b.req)) return;
  if (city.plots.filter(p => p && p.type === type).length >= b.limit) return;
  const cost = getBuildingCost(type, 1);
  if (!canPay(city, cost)) return showToast('Not enough resources.', 'red');
  pay(city, cost);
  city.plots[index] = { type, level: 0 };
  city.constructionQueue.push({ plotIndex: index, type, level: 1, finishTurn: state.turn + getBuildingTime(type, 1) });
  addLog(`${city.name}: started building ${b.name}.`, 'gold');
  closeModal('build-modal');
  renderAll();
}

function upgradeBuilding(cityId, index) {
  const city = cityById(cityId), plot = city && city.plots[index];
  if (!plot) return;
  const b = BUILDINGS_DATA[plot.type], target = plot.level + 1;
  if (plot.level >= b.maxLevel || city.constructionQueue.some(q => q.plotIndex === index)) return;
  if (plot.type === 'townhall' && !researched(city, 'basic_construction')) return showToast('Research Basic Construction to upgrade the City Hall.', 'red');
  const cost = getBuildingCost(plot.type, target);
  if (!canPay(city, cost)) return showToast('Not enough resources.', 'red');
  pay(city, cost);
  city.constructionQueue.push({ plotIndex: index, type: plot.type, level: target, finishTurn: state.turn + getBuildingTime(plot.type, target) });
  addLog(`${city.name}: upgrading ${b.name} to Lv.${target}.`, 'gold');
  renderAll();
}

async function demolishBuilding(cityId, index) {
  const city = cityById(cityId), plot = city && city.plots[index];
  if (!plot) return;
  if (city.constructionQueue.some(q => q.plotIndex === index)) return showToast('Wait for construction to finish.', 'red');
  if (plot.type === 'townhall' && plot.level <= 1) return showToast("You can't demolish the City Hall.", 'red');
  if (!(await askConfirm(`Demolish ${BUILDINGS_DATA[plot.type].name}? No refund.`, 'Demolish Building'))) return;
  if (plot.level > 1) plot.level--; else city.plots[index] = null;
  addLog(`${city.name}: demolished ${BUILDINGS_DATA[plot.type].name}.`, 'red');
  renderAll();
}

// ---- Production & Military ----
function startProduction(_, key, inputId) {
  const city = activeCity(), r = ALL_RECIPES[key];
  if (!city || !r) return;
  const amt = Math.max(1, parseInt(document.getElementById(inputId).value, 10) || 1);
  if (!hasBuilt(city, r.req)) return showToast('Missing required building.', 'red');
  if (!canPay(city, r.cost, amt)) return showToast('Not enough resources for that amount.', 'red');
  pay(city, r.cost, amt);
  city.productionQueue.push({ item: key, amt: r.out * amt, finishTurn: state.turn + r.time });
  addLog(`${city.name}: producing ${r.out * amt} ${r.name}.`, 'gold');
  renderAll();
}

function trainTroops(key, amtOverride) {
  const city = activeCity(), u = UNITS[key];
  if (!city || !u) return;
  const input = document.getElementById('train-amt-' + key);
  const amt = amtOverride || Math.max(1, parseInt(input && input.value, 10) || 1);
  const bt = UNIT_BUILDING_MAP[key], cap = getUnitProductionCap(city, key);
  if (!researched(city, u.tech)) return showToast('Research required.', 'red');
  if (!hasBuilt(city, bt)) return showToast(`Need a ${BUILDINGS_DATA[bt].name}.`, 'red');
  if (city.troops[key].prod + amt > cap) return showToast(`Exceeds production cap (${city.troops[key].prod}/${cap}).`, 'red');
  if (!canPay(city, u.req, amt)) return showToast('Not enough materials.', 'red');
  pay(city, u.req, amt);
  city.troops[key].prod += amt;
  city.trainingQueue.push({ unit: key, amt, finishTurn: state.turn + u.time });
  addLog(`${city.name}: training ${amt} ${u.name}.`, 'gold');
  renderAll();
}

function buildTradeVehicle(v) { trainTroops(v, 1); }

function acceptTrade(i) {
  const city = activeCity(), o = TRADE_OFFERS[i];
  if (!city || !o) return;
  if ((city.inventory[o.costRes] || 0) < o.costAmt || city.troops[o.vec].count < 1) return;
  const mult = 1 + (researched(city, 'trade_profit_1') ? 0.1 : 0) + (researched(city, 'trade_profit_2') ? 0.2 : 0);
  const gold = Math.floor(o.amt * mult);
  city.inventory[o.costRes] -= o.costAmt;
  city.troops[o.vec].count--;
  city.resources.gold += gold;
  addLog(`${city.name}: traded ${o.costAmt} ${o.costRes} for ${gold} gold.`, 'green');
  renderAll();
}

// ---- Commanders ----
async function appointCommander(fk, i) {
  const city = activeCity();
  if (!city) return;
  const n = await askName('Commander name:', 'Vanguard');
  if (n && n.trim()) {
    city.commanders[fk][i] = { name: n.trim().slice(0, 24) };
    addLog(`Appointed ${n.trim()} to ${FORCES[fk].name}.`, 'green');
    renderAll();
  }
}
function renameCommander(fk, i, v) {
  const city = activeCity();
  if (!city) return;
  v = v.trim();
  if (!v) return renderAll();
  city.commanders[fk][i].name = v.slice(0, 24);
  renderAll();
}
function retireCommander(fk, i) {
  const city = activeCity();
  if (!city) return;
  city.commanders[fk][i] = { name: 'Unnamed' };
  renderAll();
}

// ---- Research ----
function startResearch(key) {
  const city = activeCity(), r = RESEARCH_DATA[key];
  if (!city || !r) return;
  if (researched(city, key) || city.researchQueue.some(q => q.key === key) || city.researchQueue.length >= 2) return;
  if (!hasBuilding(city, r.reqBuilding)) return showToast('Building requirement not met.', 'red');
  if (city.resources.gold < r.cost) return showToast('Not enough gold.', 'red');
  city.resources.gold -= r.cost;
  city.researchQueue.push({ key, finishTurn: state.turn + r.time });
  addLog(`${city.name}: researching ${r.name}.`, 'gold');
  renderAll();
}

// ---- Combat ----
const randRound = x => Math.floor(x) + (Math.random() < x - Math.floor(x) ? 1 : 0);

async function launchSingle(fk, u) {
  const city = activeCity(), unit = UNITS[u], targetId = state.atk.target;
  const target = state.otherCities.find(c => c.id === targetId);
  if (!city || !target) return;
  const amt = Math.floor(+document.getElementById('atk-amt-' + u).value || 0);
  if (amt <= 0) return showToast('Enter an amount to send.', 'red');
  const ar = unit.ammo.resource, need = unit.ammo.per * amt;
  if (amt > city.troops[u].count) return showToast('Not enough units.', 'red');
  if ((city.inventory[ar] || 0) < need) return showToast(`Need ${need} ${ar}.`, 'red');
  if (fk === 'naval' && !hasBuilt(city, 'shipyard')) return showToast('Need a Shipyard.', 'red');
  if (u === 'ship' && waterDist(target.x, target.y) > 12) return showToast('Target is more than 12 squares from any sea or river - warships cannot reach it.', 'red');
  let jets = 0, jetFuel = 0, power = amt * unit.str;
  if (u === 'carrier') {
    jets = Math.min(Math.max(0, Math.floor(+document.getElementById('atk-jet-load').value || 0)), 5 * amt, city.troops.jet.count);
    jetFuel = jets * UNITS.jet.ammo.per;
    if ((city.inventory.jet_fuel || 0) < jetFuel) return showToast(`Need ${jetFuel} jet_fuel for the loaded jets.`, 'red');
    power += jets * UNITS.jet.str;
  }
  const rel = relationBetween(state.playerAllianceId, target.allianceId);
  if (state.playerAllianceId && target.allianceId && rel !== 'war') {
    if (!(await askConfirm(`This will declare WAR on [${cityTag(target)}]. Continue?`, 'Confirm Attack'))) return;
    if (!state.otherCities.find(c => c.id === targetId)) return;
    declareWarBetween(state.playerAllianceId, target.allianceId);
  }

  city.inventory[ar] -= need;
  city.inventory.jet_fuel = (city.inventory.jet_fuel || 0) - jetFuel;
  power = Math.floor(power * (1 + forceBonus(city, fk) / 100));
  const defBefore = Math.max(1, garrisonStrength(target) + target.defense);
  const kills = damageGarrison(target, power);
  let report;
  if (u === 'missile' || u === 'nuke') {
    city.troops[u].count -= amt;
    report = `${amt} ${unit.name} expended`;
  } else {
    const rate = Math.min(0.35, 0.03 + 0.2 * defBefore / (power + defBefore));
    const lost = Math.min(amt, randRound(amt * rate));
    city.troops[u].count -= lost;
    report = `${amt - lost} of ${amt} ${unit.name} returned` + (lost ? ` (${lost} lost)` : '');
    if (jets) {
      const jl = Math.min(jets, randRound(jets * rate));
      city.troops.jet.count -= jl;
      if (jl) report += `, ${jl} jets lost`;
    }
  }
  addLog(`${city.name} strikes ${target.name} with ${amt} ${unit.name} for ${power} damage - ${report}.`, 'gold');
  const kl = Object.entries(kills).map(([k, n]) => n + ' ' + UNITS[k].name).join(', ');
  addLog(`${target.name} lost ${kl || 'no units'}. Garrison left: ${Math.floor(garrisonStrength(target))} strength, defense ${Math.floor(target.defense)}/${target.maxDef}.`, '');
  if (target.defense <= 0 && garrisonStrength(target) <= 0) {
    addLog(`${target.name}'s defenses are broken. Open Launch Attack > Occupy to ruin or capture it.`, 'green');
  }
  window.MP?.combatAction('attack', target, { damage: power, kills });
  renderAll();
}

const OCCUPY_TURNS = 3;
const garrisonStrength = t => Object.entries(t.troops || {}).reduce((s, [k, v]) => s + (v.count || 0) * UNITS[k].str, 0);
function damageGarrison(t, power) {
  const killed = {};
  let rem = power;
  Object.keys(t.troops).filter(k => UNITS[k].str > 0).sort((a, b) => UNITS[a].str - UNITS[b].str).forEach(k => {
    const n = Math.min(t.troops[k].count, Math.floor(rem / UNITS[k].str));
    if (n > 0) { t.troops[k].count -= n; rem -= n * UNITS[k].str; killed[k] = n; }
  });
  if (!Object.keys(t.troops).some(k => UNITS[k].str > 0 && t.troops[k].count > 0)) t.defense = Math.max(0, t.defense - rem);
  return killed;
}
function returnUnits(op, from) { from.troops.soldier.count += op.units.soldier; from.troops.tank.count += op.units.tank; }

async function startOccupation() {
  const city = activeCity(), targetId = state.atk.target, t = state.otherCities.find(c => c.id === targetId);
  if (!city || !t) return;
  if (t.defense > 0) return showToast('Defense must be 0 first. Use Attack.', 'red');
  if (state.occupations.some(o => o.targetId === t.id)) return;
  const s = Math.max(0, Math.floor(+document.getElementById('occ-soldier').value || 0));
  const k = Math.max(0, Math.floor(+document.getElementById('occ-tank').value || 0));
  if (s > city.troops.soldier.count || k > city.troops.tank.count) return showToast('Not enough units in ' + city.name + '.', 'red');
  if (s * UNITS.soldier.str + k * UNITS.tank.str < 100) return showToast('Commit at least 100 strength (e.g. 10 soldiers).', 'red');
  if (state.playerAllianceId && t.allianceId && relationBetween(state.playerAllianceId, t.allianceId) !== 'war') {
    if (!(await askConfirm(`This will declare WAR on [${cityTag(t)}]. Continue?`, 'Begin Occupation'))) return;
    if (!state.otherCities.find(c => c.id === targetId)) return;
    declareWarBetween(state.playerAllianceId, t.allianceId);
  }
  city.troops.soldier.count -= s;
  city.troops.tank.count -= k;
  state.occupations.push({ id: 'o' + Date.now(), fromId: city.id, targetId: t.id, units: { soldier: s, tank: k }, readyTurn: state.turn + OCCUPY_TURNS });
  addLog(`${city.name}: occupation of ${t.name} begun. Ready in ${OCCUPY_TURNS} turns.`, 'gold');
  renderAll();
}

function cancelOccupation(id) {
  const op = state.occupations.find(o => o.id === id);
  if (!op) return;
  state.occupations = state.occupations.filter(o => o.id !== id);
  const f = cityById(op.fromId);
  if (f) returnUnits(op, f);
  addLog('Occupation force recalled.', 'gold');
  renderAll();
}

function finishOccupation(id, mode) {
  const op = state.occupations.find(o => o.id === id);
  if (!op) return;
  const t = state.otherCities.find(c => c.id === op.targetId), from = cityById(op.fromId) || state.cities[0];
  state.occupations = state.occupations.filter(o => o.id !== id);
  if (!t) { if (from) returnUnits(op, from); return renderAll(); }
  if (mode === 'capture') {
    captureCity(t, from);
    t.troops.soldier.count = op.units.soldier;
    t.troops.tank.count = op.units.tank;
  } else {
    ruinCity(t, from, op);
  }
  renderAll();
}

function ruinCity(t, from, op) {
  state.otherCities = state.otherCities.filter(c => c.id !== t.id);
  const old = state.alliances[t.allianceId];
  if (old) old.members = old.members.filter(m => m !== t.id);
  const loot = [];
  for (const r in t.resources) {
    const take = Math.floor(t.resources[r] * 0.25);
    if (take > 0 && from) { from.resources[r] += take; loot.push(take + ' ' + r); }
  }
  if (from) returnUnits(op, from);
  window.MP?.combatAction('ruin', t, { cityId: t.id });
  addLog(`${t.name} has been RUINED. Salvage sent to ${from ? from.name : 'capital'}: ${loot.join(', ') || 'nothing'}.`, 'red');
}

function captureCity(t, from) {
  state.otherCities = state.otherCities.filter(c => c.id !== t.id);
  const old = state.alliances[t.allianceId];
  if (old) old.members = old.members.filter(m => m !== t.id);
  const loot = [];
  for (const r in t.resources) {
    const take = Math.floor(t.resources[r] * 0.4);
    if (from) from.resources[r] += take;
    t.resources[r] = Math.floor(t.resources[r] * 0.2);
    if (take > 0) loot.push(take + ' ' + r);
  }
  for (const k in t.inventory) t.inventory[k] = 0;
  for (const k in t.troops) t.troops[k] = { count: 0, prod: 0 };
  t.maxDef = 500 + townBuildingLevelSum(t, 'outpost') * 120;
  t.defense = 250;
  window.MP?.combatAction('capture', t, { cityId: t.id });
  t.isPlayer = true;
  t.remote = false;
  t.isRemotePlayer = false;
  t.ownerName = undefined;
  t.allianceId = state.playerAllianceId;
  if (!t.plots || t.plots.length < 30) t.plots = Array(30).fill(null);
  if (!t.plots[0]) t.plots[0] = { type: 'townhall', level: 1 };
  const mkCmd = () => ({ name: 'Unnamed' });
  if (!t.commanders || !t.commanders.land) {
    t.commanders = { land: [mkCmd(), mkCmd(), mkCmd()], aviation: [mkCmd(), mkCmd(), mkCmd()], naval: [mkCmd(), mkCmd(), mkCmd()], launchers: [mkCmd(), mkCmd(), mkCmd()], special: [] };
  }
  state.cities.push(t);
  if (state.playerAllianceId && state.alliances[state.playerAllianceId]) state.alliances[state.playerAllianceId].members.push(t.id);
  addLog(`${t.name} & ${provinceName(t)} CAPTURED! Plunder sent to ${from ? from.name : 'capital'}: ${loot.join(', ') || 'nothing'}.`, 'green');
}

// ---- Turn processing ----
function endTurn() {
  if (!state.cities.length) return showToast('Log in first to play your turn.', 'red');
  state.turn++;
  state.cities.forEach(c => {
    c.maxDef = 500 + townBuildingLevelSum(c, 'outpost') * 120;
    const p = townProduction(c), up = townUpkeep(c);
    ['oil', 'iron', 'coal', 'bauxite', 'silica', 'wood'].forEach(r => { c.resources[r] += p[r]; });
    c.resources.gold += p.gold - up.final;
    if (c.resources.gold < 0) {
      c.resources.gold = 0;
      let lost = false;
      for (const k in c.troops) {
        const n = Math.ceil(c.troops[k].count * 0.2);
        if (n > 0) { c.troops[k].count -= n; lost = true; }
      }
      if (lost) addLog(`${c.name}: out of gold — troops disbanded!`, 'red');
    }
    c.constructionQueue = c.constructionQueue.filter(q => {
      if (q.finishTurn > state.turn) return true;
      if (c.plots[q.plotIndex]) c.plots[q.plotIndex].level = q.level;
      addLog(`${c.name}: ${BUILDINGS_DATA[q.type].name} Lv.${q.level} completed.`, 'green');
      return false;
    });
    (c.towns || []).forEach(tw => {
      tw.constructionQueue = tw.constructionQueue.filter(q => {
        if (q.finishTurn > state.turn) return true;
        if (tw.plots[q.plotIndex]) tw.plots[q.plotIndex].level = q.level;
        addLog(`${tw.name} (${provinceName(c)}): ${TOWN_BUILDINGS_DATA[q.type].name} Lv.${q.level} completed.`, 'green');
        return false;
      });
      const fuelProd = tw.plots.reduce((s, pl) => s + (pl && pl.type === 'fuel_depot' && pl.level > 0 ? pl.level * 5 : 0), 0);
      if (fuelProd) tw.jetFuel += fuelProd;
    });
    c.researchQueue = c.researchQueue.filter(q => {
      if (q.finishTurn > state.turn) return true;
      c.research[q.key] = { completed: true, completedTurn: state.turn };
      addLog(`${c.name}: research complete — ${RESEARCH_DATA[q.key].name}.`, 'green');
      return false;
    });
    c.productionQueue = c.productionQueue.filter(q => {
      if (q.finishTurn > state.turn) return true;
      c.inventory[q.item] = (c.inventory[q.item] || 0) + q.amt;
      return false;
    });
    c.trainingQueue = c.trainingQueue.filter(q => {
      if (q.finishTurn > state.turn) return true;
      c.troops[q.unit].count += q.amt;
      addLog(`${c.name}: ${q.amt} ${UNITS[q.unit].name} ready.`, 'green');
      return false;
    });
    for (const k in c.troops) c.troops[k].prod = 0;
  });

  state.airFlights = state.airFlights.filter(f => {
    if (f.arriveTurn > state.turn) return true;
    if (f.destType === 'city') {
      const c = cityById(f.destId) || state.cities[0];
      if (c) {
        c.troops.jet.count += f.jets;
        c.inventory.jet_fuel = (c.inventory.jet_fuel || 0) + f.jets * f.fuelPerJet;
        addLog(`${f.jets} Fighter Jets landed back at ${c.name}.`, 'green');
      }
    } else {
      const tw = subTownById(f.destId);
      if (tw) {
        tw.jets += f.jets;
        tw.wingFuel += f.jets * f.fuelPerJet;
        addLog(`${f.jets} Fighter Jets landed at ${tw.name} Airstrip.`, 'green');
      } else if (state.cities[0]) {
        state.cities[0].troops.jet.count += f.jets;
      }
    }
    return false;
  });

  state.occupations = state.occupations.filter(o => {
    const tc = state.otherCities.find(c => c.id === o.targetId);
    if (!tc) { const f = cityById(o.fromId); if (f) returnUnits(o, f); return false; }
    if (o.readyTurn === state.turn) addLog(`Occupation force is ready at ${tc.name}: choose Ruin or Capture.`, 'green');
    return true;
  });

  // Slight local defense recovery for owned cities not under siege
  state.cities.forEach(c => {
    c.defense = Math.min(c.maxDef, (c.defense || 0) + c.maxDef * 0.05);
  });

  renderAll();
}

// ============================================================================
// INIT
// ============================================================================
document.querySelectorAll('.nav-btn').forEach(b => { b.onclick = () => showView(b.dataset.target); });
document.getElementById('next-turn-btn').onclick = endTurn;
syncDotsBtn();
coreRenderAll();
