import showroomFeatures from './showroom-features.json';

type Story = {
  title: string;
  body: string;
  details: Record<string, string>;
};

// Each entry uses the Moroccan manufacturer sheet linked on its product record.
export const features: Record<string, Story> = {
  ...showroomFeatures,
  'voge-625dsx': {
    title: 'A twin with a touring rhythm',
    body: 'A 270° crank gives the 581 cc twin its distinctive cadence. Eco and Sport modes change the response at the throttle. The figures shown here describe the standard engine. VOGE also lists a separate 35 kW A2 version.',
    details: {'Front suspension':'41 mm inverted fork','Rear suspension':'Monoshock with adjustable spring preload','Front brakes':'Twin 298 mm wave discs, four-piston radial calipers','Rider aids':'Switchable traction control and rear ABS','Wheels':'19-inch front and 17-inch rear, tubeless spokes'},
  },
  'voge-300ds': {title:'A light single for the road',body:'The 2027 300DS puts a liquid-cooled single behind a 17-inch front wheel. Its upside-down fork offers 134 mm of travel, with a 300 mm disc handling front braking.',details:{'Front fork':'35 mm inverted, 134 mm travel','Front brake':'300 mm disc','Length':'2,058 mm'}},
  'voge-300-rally': {title:'Travel for uneven ground',body:'A tall 915 mm seat and 21-inch front wheel give the Rally its upright stance. The 41 mm fork has 240 mm of travel for the rise and fall of a trail.',details:{'Front travel':'240 mm','Front brake':'265 mm disc','Wheelbase':'1,430 mm'}},
  'voge-300ac': {title:'An exposed single and a short wheelbase',body:'The compact 300AC pairs its 292 cc single with a 1,360 mm wheelbase. The open bodywork leaves the engine in view, framed by a low tank and a short tail.',details:{'Front fork':'Inverted, 119 mm travel','Front tyre':'110/70-17','Length':'2,025 mm'}},
  'voge-300rr': {title:'Sport proportions in 292 cc',body:'The stepped seat and fairing wrap closely around the single-cylinder engine. A 780 mm seat and a six-speed gearbox give this small sport bike a different character from the taller Rally.',details:{'Front suspension':'Inverted fork, 119 mm travel','Front tyre':'110/70-17','Wheelbase':'1,360 mm'}},
  'voge-525dsx': {title:'A chassis built around the front wheel',body:'A 19-inch spoked front wheel leads the 525DSX. Its adjustable Kayaba fork sits above two floating brake discs. The windscreen can be moved by hand between two positions.',details:{'Front suspension':'41 mm inverted KYB fork','Front brakes':'Twin 298 mm discs, Nissin calipers','Rear brake':'240 mm disc','Rider aids':'Switchable traction control, two ride modes'}},
  'voge-800-rally': {title:'Room for the suspension to move',body:'The 800 Rally combines a 21-inch front wheel with 200 mm of front wheel travel. Riders can adjust preload, compression and rebound on the 43 mm KYB fork.',details:{'Front tyre':'90/90-21 Pirelli Scorpion Rally STR','Front brakes':'Twin discs, four-piston radial Nissin calipers','Wheelbase':'1,576 mm'}},
  'voge-900dsx': {title:'A long chassis for the big twin',body:'The 895 cc engine sits within a 1,580 mm wheelbase. A steering damper works alongside the adjustable inverted fork, while twin front discs use Brembo calipers.',details:{'Front tyre':'90/90-21 Michelin Anakee 3','Front brakes':'Twin discs, Brembo calipers, dual-channel ABS','Length':'2,314 mm'}},
  'voge-rr660s': {title:'Four cylinders, high in the rev range',body:'The 662.8 cc four-cylinder engine reaches its published peak power at 11,500 rpm. At the front, a 43 mm KYB fork carries radial Brembo calipers and floating discs.',details:{'Front suspension':'43 mm inverted KYB fork','Front brakes':'300 mm floating discs, radial four-piston Brembo calipers'}},
  'voge-525cu': {title:'Low seat, long silhouette',body:'A 710 mm seat is set low between the tank and rear wheel. The 1,480 mm wheelbase and wide 16-inch front tyre give the 494 cc twin its cruiser proportions.',details:{'Front tyre':'130/90-16','Wheelbase':'1,480 mm','Front brake':'Disc'}},
  'voge-sr16-200': {title:'A city scooter on a tall front wheel',body:'The SR16 combines a 16-inch front rim with a compact 174.1 cc engine. A flat step-through and automatic transmission suit frequent stops around town.',details:{'Front fork':'33 mm telescopic fork','Front brake':'Disc with ABS','Seat height':'800 mm'}},
  'voge-sr3': {title:'A compact cockpit for the commute',body:'A colour LCD sits behind the screen. Keyless starting, an onboard camera and traction control complement the automatic transmission on this 244 cc scooter.',details:{'Front suspension':'35 mm telescopic fork','Front tyre':'120/70-14','Seat height':'770 mm'}},
  'voge-sr450x': {title:'A twin beneath the step-through',body:'Two cylinders and an automatic CVT sit beneath the SR450X’s broad seat. A 17-inch spoked front wheel and adjustable KYB rear suspension distinguish its chassis from a conventional city scooter.',details:{'Front fork':'43 mm inverted KYB','Front and rear tyres':'110/70-17 and 150/70-14','Dimensions':'2,165 × 879 × 1,440 mm','Cockpit':'7-inch TFT, electric windscreen'}},
  'benelli-trk-702': {title:'The road-going TRK',body:'Cast aluminium wheels measure 17 inches at both ends. A 120/70 front tyre, 810 mm seat and twin 320 mm front discs define the road-focused member of the TRK pair.',details:{'Frame':'Steel trellis','Front travel':'140 mm','Ground clearance':'190 mm','Dimensions':'2,200 × 925 × 1,390 mm'}},
  'benelli-trk-702x': {title:'The taller, spoked-wheel TRK',body:'The X shares the 698 cc twin with the TRK 702, then raises the seat to 830 mm and fits a 19-inch spoked front wheel. Ground clearance increases to 210 mm.',details:{'Front tyre':'110/80-19','Front brakes':'Twin 320 mm discs','Rear brake':'260 mm disc','Dimensions':'2,220 × 925 × 1,420 mm'}},
  'austin-strada-50': {title:'Small wheels for city streets',body:'The Strada uses matching 12-inch tyres front and rear. Its four-stroke 49 cc single, 92 kg listed weight and 6.6 litre tank keep the package compact.',details:{'Front brake':'Disc','Rear brake':'Drum','Front and rear tyres':'100/80-12'}},
  'austin-evotech-50': {title:'A larger tank in the 50 class',body:'The EVO-TECH carries eight litres of fuel above a 49 cc four-stroke single. Its wheels differ in size, with a 13-inch front and a wider 12-inch rear tyre.',details:{'Front tyre':'110/70-13','Rear tyre':'120/70-12','Listed weight':'99 kg'}},
};
