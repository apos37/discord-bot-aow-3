const boosts = [
  {
    name: 'Air raid',
    desc: 'This is used to defend against aviation. Protects both ground units and buildings from enemy aviation.',
    bonuses: [
      'Increases damage for mobile and stationary ani air',
      'Increases the viewing range of mobile and stationary anti air',
      'Increases the firing range for mobile and stationary anti air',
      'Decreases the damage dealt by enemy aviation',
    ],
    image: 'https://i.imgur.com/O4Hsj6S.png',
  },
  {
    name: 'Air attack',
    desc: 'Increases the efficiency of air units in attacking. Must be used when using air units to attack.',
    bonuses: [
      'Increases damage dealt by aviation',
      'Increases movement speed of air units',
    ],
    image: 'https://i.imgur.com/eMvcIuE.png',
  },
  {
    name: 'Aviation servicing',
    desc: 'Assists to shorten the time interval between attacking using fighters or bombers. Also helps tp heal fighters and bombers stationed in an airfield quicker.',
    bonuses: [
      'Increases recovery rate of fighters and bombers in airfields',
      'Increases the refueling rate of fighters and bombers in airfields',
    ],
    image: 'https://i.imgur.com/3vHK433.png',
  },
  {
    name: 'Aviation production',
    desc: 'Increases how quickly aviation units are produced. Most effective when producing aviation from many avia factories simultaneously.',
    bonuses: ['Decreases the production time of air units'],
    image: 'https://i.imgur.com/l7Gde5G.png',
  },
  {
    name: 'Common attack',
    desc: 'Increases the efficiency of all units in attacking. Can be used when using all types of units to attack.',
    bonuses: [
      'Increases damage dealt by all units',
      'Increases movement speed of all units',
      'Increases the firing range of ground and naval units at the gold level',
    ],
    image: 'https://i.imgur.com/yQrz3YG.png',
  },
  {
    name: 'Common defense',
    desc: 'Use this boost to protect your base from enemy attacks. The boost is twice as effective in resisting rush attacks during the first 10 minutes of a battle.',
    bonuses: [
      'Increases damage dealt by all units',
      'Increases building damage and armor',
      'Increases building firing range',
    ],
    image: 'https://i.imgur.com/k2JAYXy.png',
  },
  {
    name: 'Common production',
    desc: 'Increases how quickly all units are produced. Most effective when producing a variety of units from a variety of buildings simultaneously. Significantly speeds up the preparation of an attack consisting of different types of units. Can also speed up superweapon production.',
    bonuses: [
      'Decreases the production time of air units',
      'Decreases production time of super weapons',
    ],
    image: 'https://i.imgur.com/IdmdG3y.png',
  },
  {
    name: 'Advanced construction',
    desc: 'Assists with the rapid construction of the base and your buildings. Good to use when constructing several buildings simultaneously, or when needing to make a rapid transition between headquarters levels. Also can be used to speedup construction of critical buildings such as a shipyard when needing to collect containers.',
    bonuses: ['Increases the construction rate for all buildings'],
    image: 'https://i.imgur.com/F7GMgJx.png',
  },
  {
    name: 'Emergency measures',
    desc: 'A boost which helps with base sustainability while being attacked or after being attacked. Assists with base recovery and base defense.',
    bonuses: [
      'Increases the armor of all buildings',
      'Increases the damage of all buildings',
      'Supplies a fixed amount of energy while the boost is active, which covers for lost power plants',
    ],
    image: 'https://i.imgur.com/mrVjjUP.png',
  },
  {
    name: 'Reserve headquarters',
    desc: 'Allows for the reconstruction of the headquarters for free. Can only be used 1 time per battle.',
    bonuses: [
      'Restores a lost headquarters(initial headquarters at the starting position) up to level 3 at an enhanced construction rate',
    ],
    image: 'https://i.imgur.com/K9FdvlT.png',
  },
  {
    name: 'Infantry attack',
    desc: 'Increases the efficiency of infantry in attacking. Must be used when using infantry units to attack.',
    bonuses: [
      'Increases damage dealt by infantry',
      'Increases the movement speed of infantry',
      'Increases firing range of infantry by 1 cell at the gold level',
    ],
    image: 'https://i.imgur.com/MiwK8Tw.png',
  },
  {
    name: 'Infantry training',
    desc: 'Increases how quickly infantry units are produced. Most effective when producing infantry from many barracks simultaneously. Also very good to use at the start of the battle, when producing infantry for container capture and collection.',
    bonuses: ['Decreases the production time of infantry'],
    image: 'https://i.imgur.com/6n7EoFS.png',
  },
  {
    name: 'Infantry scouting',
    desc: 'Improves the scouting and reconaissance abilities of infantry greatly. Preferably usable when capturing containers with infantry in early stages of the battle, or to enhance the view of hidden infantry in forests as Resistance.',
    bonuses: [
      'Increases the view radius of infantry',
      'Increases the movement speed of infantry units',
    ],
    image: 'https://i.imgur.com/u3xNGPJ.png',
  },
  {
    name: 'Naval attack',
    desc: 'Increases the efficiency of navy in attacking. Must be used when using naval units to attack the enemy fleet or coastal defenses',
    bonuses: ['Increases damage dealt by navy', 'Increases movement speed of navy', 'Increases firing range by 1 cell at the gold level'],
    image: 'https://i.imgur.com/Q9P6CK3.png',
  },
  {
    name: 'Naval Production',
    desc: 'Increases how quickly the fleet produced. Most effective when producing navy from many avia shipyards simultaneously. It also greatly assists in producing navy for resource collection at sea.',
    bonuses: ['Decreases the production time of sea units'],
    image: 'https://i.imgur.com/36cmiWX.png',
  },
  {
    name: 'Naval Scout',
    desc: 'Increases the speed, vision range and container collection speed of naval units. It is therefore useful when competing for containers and to spot the enemy without the help of other scouting units.',
    bonuses: ['Increases speed', 'Increases vision range', 'Reduces container collection speed'],
    image: 'https://i.imgur.com/WN38m3R.png',
  },
  {
    name: 'Reconstruction',
    desc: 'Allows recovery of lost administration buildings. Can only be used once per battle. Can only recover admininstration buildings lost within the past 5 minutes of the battle. Very good to use after losing many administration buildings after an enemy attack.',
    bonuses: ['Allows for the free restoration of up to 6 administration buildings at an advanced construction rate'],
    image: 'https://i.imgur.com/265ENSK.png',
  },
  {
    name: 'Common recovery',
    desc: 'Helps with regeneration of units and buildings by increasing the healing rate greatly. Most useful after being attacked with several damaged buildings, or on retreat with an injured army.',
    bonuses: ['Increases the recovery rate for damaged units and buildings'],
    image: 'https://i.imgur.com/2O0t2Xm.png',
  },
  {
    name: 'Advanced supply',
    desc: 'Icreases the income from supply centers in battle. Works better with a larger number of supply centers on the battlefield.',
    bonuses: ['Increases resource income from supply centers'],
    image: 'https://i.imgur.com/DLJxB91.png',
  },
  {
    name: 'Vehicle attack',
    desc: 'Increases the efficiency of ground vehicles in attacking. Must be used when using ground vehicles to attack.',
    bonuses: ['Increases damage dealt by ground vehicles', 'Increases movement speed of ground vehicles', 'Increases firing range of ground vehicles by 1 cell at the gold level'],
    image: 'https://i.imgur.com/6oMhCvM.png',
  },
  {
    name: 'Vehicle production',
    desc: 'Increases how quickly vehicles are produced. Most effective when producing vehicles from many avia factories simultaneously. Good for speeding up vehicle production in preparation for an attack.',
    bonuses: ['Decreases the production time of vehicles'],
    image: 'https://i.imgur.com/gSNX318.png',
  },
  {
    name: 'Vehicle scouting',
    desc: 'Significantly improves the scouting and reconaissance abilities of ground vehicles. Very good to use when scouting the enemy base with vehicles. Can also assist in capturing points of interest with vehicles, making vehicles arrive faster due to enhanced speed. This boost may also assist in giving artillery a greated line of sight for firing, hence greatly increasing the efficiency of artillery units.',
    bonuses: ['Increases the view radius of all ground vehicles', 'Increases movement speed of all vehicles'],
    image: 'https://i.imgur.com/t32a70a.png',
  },
];

module.exports = boosts;