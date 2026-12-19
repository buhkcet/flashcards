/* Materials 2 · Final exam (Midterm 2 to end of course: metal forming onward)
   Registered as "materials2/final" (must match the course and exam ids in data/courses.js). */
FC.register("materials2/final",(()=>{
/* Chapter names. Add new chapters here. */
const CH={9:"Metal forming fundamentals",10:"Metal forming processes",11:"Fundamentals of machining",12:"Machining operations",13:"Joining"};
/* Cards: {ch, lec, n (question no.), q, a, why, mis (optional common mistake), chk (optional: verify against slides)} */
/* r`…` text can hold equations, lists and new lines; see "Text format" in HOW-TO-ADD.md. */
const r=String.raw;
const D=[
// ---------- Ch 9 Metal forming fundamentals · From the slides (moved from Midterm 2) ----------
{ch:9,lec:1,n:"1",q:"Compare bulk deformation and sheet metal working: starting material, surface-area-to-volume ratio, amount of deformation, and power needed.",a:"Bulk: billets or bars, low surface-area-to-volume ratio, large deformation through the whole volume, more power. Sheet metal: sheets, strips or coils, high surface-area-to-volume ratio, smaller and localized deformation, less power.",why:"Bulk processes make a major change of shape. A sheet metal part is called a stamping."},
{ch:9,lec:1,n:"2",q:"Name the four bulk deformation processes and the three basic sheet metal working processes.",a:"Bulk: rolling, forging, extrusion, wire and bar drawing. Sheet metal: shearing (cutting), bending, deep drawing.",why:"These are covered in detail in Chapters 18 and 19."},
{ch:9,lec:1,n:"3",q:"Which process parameters in metal forming affect the power required?",a:"Force (tensile, compressive, shear, flexural), strain rate, temperature, and friction between the work and the tool.",why:"Metal forming shapes the work by plastically deforming it against a die. All four change how much force, and so power, that takes."},
{ch:9,lec:1,n:"4",q:"Why does a manufacturing engineer need the material's stress-strain behavior to plan a forming process?",a:"To estimate the stress, and so the force, needed to deform the material by the desired strain. The power, and the size of the motor, scale with that force.",why:"Temperature and strain rate are then chosen so the part is formed in the shortest time with the least power."},
{ch:9,lec:1,n:"5",q:"How are engineering stress and strain different from true stress and strain? Give the formulas.",a:r`Engineering values use the original dimensions:
\[s = \frac{F}{A_0}, \quad e = \frac{L - L_0}{L_0}\]
True values use the current dimensions:
\[\sigma &= \frac{F}{A} = s(1 + e) \\ \varepsilon &= \ln\frac{L}{L_0} = \ln(1 + e)\]`,why:r`In forming the cross-section changes a lot, so true stress and strain are used. \(\sigma = s(1 + e)\) assumes constant volume.`,mis:"Using engineering strain for large deformations. It underestimates the stress the material actually carries."},
{ch:9,lec:1,n:"6",q:"What is the flow curve? Write its equation and name the constants.",a:r`The true stress–true strain curve beyond the yield point:
\[Y_f = K\varepsilon^n\]
- \(K\) = strength coefficient
- \(n\) = strain-hardening exponent`,why:r`On log-log axes it is a straight line with slope \(n\). \(K\) equals the flow stress at a true strain of 1.`},
{ch:9,lec:1,n:"7",q:"What is the average flow stress, and what is its formula?",a:r`The flow stress averaged over the deformation from zero to the final strain \(\varepsilon\):
\[\bar{Y}_f = \frac{K\varepsilon^n}{1 + n}\]`,why:"Flow stress keeps rising as the metal strain-hardens, so the average is used to estimate the work done over the whole deformation."},
{ch:9,lec:1,n:"8",q:"K = 850 MPa, n = 0.3. A 100 mm gage length is stretched to 157 mm. Find the flow stress at the new length and the average flow stress.",a:r`\(Y_f \approx 669\) MPa
\(\bar{Y}_f \approx 515\) MPa`,why:r`1. True strain:
\[\varepsilon = \ln\frac{157}{100} = 0.451\]
2. Flow stress:
\[Y_f = 850(0.451)^{0.3} = 669\text{ MPa}\]
3. Average flow stress:
\[\bar{Y}_f = \frac{669}{1.3} = 515\text{ MPa}\]`,mis:"Using engineering strain (0.57) instead of true strain."},
{ch:9,lec:1,n:"9",q:"How does raising the forming temperature change the flow curve?",a:"Yield strength, strength coefficient K and strain-hardening exponent n decrease. Strain to failure (ductility) increases.",why:"How much they drop depends on the forming temperature relative to the recrystallization temperature."},
{ch:9,lec:1,n:"10",q:"Why can't a 1.1 in. steel plate be cold rolled to 0.1 in. in one pass?",a:"That is a 90% reduction, and most steels fail at 20–40% strain.",why:r`With width constant:
\[\text{Reduction} &= \frac{t_0 - t_f}{t_0} \\ &= \frac{1.1 - 0.1}{1.1} = 90\%\]
The reduction per pass must stay below about 40%.`},
{ch:9,lec:1,n:"11",q:"Rolling 1.1 in. to 0.1 in. at up to 30% reduction per pass: how many passes, and what reduction does the last pass need?",a:"7 passes. The last pass needs about 22.7%.",why:r`1. After \(k\) passes at 30%, the thickness is:
\[t = 1.1(0.7)^k\]
2. That gives 0.77, 0.539, 0.377, 0.264, 0.185, 0.129 in.
3. A 7th pass at 30% would give 0.091 in., which is too thin. It only needs:
\[\frac{0.129 - 0.1}{0.129} \approx 22.7\%\]`},
{ch:9,lec:1,n:"12",q:"Why must the steel be annealed between cold rolling passes?",a:"To recrystallize it, which restores the undeformed state before the next pass.",why:"Each pass strain-hardens the metal and uses up ductility. Recrystallization removes the effect of the plastic deformation, so the next pass starts from a soft, ductile state."},
{ch:9,lec:1,n:"13",q:"How are annealing temperature and recrystallization time related, and how is the recrystallization temperature TR defined?",a:"Higher annealing temperature → shorter recrystallization time. TR is the temperature at which recrystallization completes in about 1 hour.",why:"Recrystallization is thermally activated, so it speeds up sharply with temperature.",chk:"The slide shows this as a plot (1 hour at TR). Confirm the definition against the slide."},
{ch:9,lec:1,n:"14",q:"Classify cold, warm and hot working by temperature.",a:"Cold: room temperature up to 0.3Tm. Warm: 0.3Tm to TR (≈ 0.5Tm). Hot: TR (≈ 0.5Tm) up to Tm.",why:"Tm is the melting point on an absolute scale (K). The class depends on where the forming temperature sits relative to recrystallization.",mis:"Computing the ratio with °C instead of kelvin."},
{ch:9,lec:1,n:"15",q:"Which of cold, warm and hot working need annealing between passes? Why doesn't the other?",a:"Cold and warm working need annealing between passes. Hot working doesn't.",why:"Hot working is above TR, so the metal recrystallizes during deformation (dynamic recrystallization). That allows large reductions in hot rolling without separate annealing steps."},
{ch:9,lec:1,n:"16",q:"Advantages and disadvantages of cold working?",a:"Pros: better accuracy and tolerances, better surface finish, strain hardening raises strength and hardness, grain flow can give useful directional properties, no heating needed. Cons: higher forces and power, surfaces must be free of scale and dirt, ductility and strain hardening limit how much forming can be done.",why:"Some metals must be annealed before further cold forming, and some are not ductile enough to be cold worked at all."},
{ch:9,lec:1,n:"17",q:"What are the advantages of warm working over cold working?",a:"Less strain hardening and higher ductility (K and n are lower), so lower forming force and power.",why:"It sits between cold and hot working: warmer than room temperature but still below TR."},
{ch:9,lec:1,n:"18",q:"Advantages and disadvantages of hot working?",a:"Pros: large shape changes possible (high ductility), lower forces and power, metals that crack when cold worked can be formed, properties generally isotropic, no work hardening. Cons: lower dimensional accuracy, higher total energy (heating), scale and poorer surface finish, shorter tool life.",why:"The lower forming force comes from the low flow stress above TR, but heating the work costs energy.",mis:"Saying hot working needs less total energy. It needs less forming force, but more total energy."},
{ch:9,lec:1,n:"19",q:"A part will be cold formed afterwards. Should the earlier forming be hot or cold? Why?",a:"Hot.",why:"Hot working leaves no work hardening, so the part keeps its full ductility for the later cold forming."},
{ch:9,lec:1,n:"20",q:"How does strain rate affect the flow curve? Write the equation and name the constants.",a:r`Higher strain rate raises the flow stress:
\[Y_f = C\dot{\varepsilon}^m\]
- \(C\) = strength coefficient (not the same as \(K\))
- \(m\) = strain-rate sensitivity exponent`,why:"The slides say yield strength, C and m increase with strain rate. The effect matters most in hot working.",chk:"Confirm against Fig. 18.5 which quantities the slides say increase with strain rate."},
{ch:9,lec:1,n:"21",q:"With strain rate held constant, how do C and m change as temperature rises?",a:"C decreases and m increases.",why:"On the log-log plot of flow stress vs. strain rate, curves at higher temperature sit lower (smaller C) and are steeper (larger m).",chk:"Read off Fig. 18.6 on the slide to confirm."},
{ch:9,lec:1,n:"22",q:"Which flow-stress equation is used for cold/warm working and which for hot working? Why can strain rate be ignored in the first case?",a:r`Cold and warm:
\[Y_f = K\varepsilon^n, \quad \bar{Y}_f = \frac{K\varepsilon^n}{1 + n}\]
Hot:
\[Y_f = C\dot{\varepsilon}^m\]`,why:"The general form depends on strain, strain rate and temperature. m is small in cold and warm working (and in hot working at low strain rate), so the strain-rate effect is neglected there.",chk:"The slide's wording on when each equation applies is garbled in the text; confirm against slide 26."},
{ch:9,lec:1,n:"23",q:"A part is compressed from h = 100 mm to 50 mm at a hot working temperature, platen speed 200 mm/s. C = 95 MPa, m = 0.2. Find the flow stress at the final height.",a:r`\(Y_f \approx 125\) MPa`,why:r`1. Strain rate at the final height:
\[\dot{\varepsilon} = \frac{v}{h} = \frac{200}{50} = 4\text{ s}^{-1}\]
2. Flow stress:
\[Y_f = 95(4)^{0.2} = 125.4\text{ MPa}\]`,mis:"Using the starting height (100 mm) for the strain rate. It must be the current height."},
{ch:9,lec:1,n:"24",q:"What are the effects of friction in metal forming, and when is it worst?",a:"It reduces metal flow, increases forces and power, and increases tool wear. Friction and tool wear are worse in hot working.",why:"Lubricants are used to reduce it."},
{ch:9,lec:1,n:"25",q:"What decides the choice of lubricant in metal forming?",a:"Type of forming process, hot or cold working, work material, chemical reactivity with tool and work metals, ease of application, and cost.",why:"Hot working, for example, needs lubricants that survive high temperature (such as glass or graphite), while cold working can use oils and soaps."},
// ---------- Ch 9 Metal forming fundamentals · Questions for interaction ----------
{ch:9,lec:2,n:"1",q:"Plastic deformation over the entire volume of the starting material occurs during (bulk deformation / sheet-metal working).",a:"Bulk deformation.",why:"Bulk deformation starts from billets or bars with a low surface-area-to-volume ratio and makes a major change of shape through the whole volume. In sheet metal working the deformation is smaller and localized."},
{ch:9,lec:2,n:"2",q:"(Bulk deformation / Sheet-metal working) requires higher force and power.",a:"Bulk deformation.",why:"Large deformation of the whole volume needs more force and power. Sheet metal working deforms only local regions."},
{ch:9,lec:2,n:"3",q:"(Modulus / Yield strength) is important during metal forming.",a:"Yield strength (and the flow stress beyond it).",why:"Forming means permanent plastic deformation, so the applied stress must exceed yield and keep following the flow curve. Modulus only governs the elastic part (it matters for springback).",mis:"Picking modulus because it measures stiffness."},
{ch:9,lec:2,n:"4",q:"Which forming parameters affect the power required in metal forming?",a:"Force (tensile, compressive, shear, flexural), strain rate, temperature, and friction between the work and the tool.",why:"Together with the material's flow stress, these set the force needed, and power scales with force."},
{ch:9,lec:2,n:"5",q:"What is the difference between true and engineering stress?",a:r`Engineering stress uses the original area:
\[s = \frac{F}{A_0}\]
True stress uses the instantaneous area:
\[\sigma = \frac{F}{A} = s(1 + e)\]`,why:r`In forming the cross-section changes a lot, so true stress and true strain, \(\varepsilon = \ln(1 + e)\), are used. The true stress-strain curve beyond yield is the flow curve.`},
{ch:9,lec:2,n:"6",q:"Metals and alloys with (high / low) n show more strain hardening.",a:"High n.",why:r`\(n\) is the strain-hardening exponent in \(Y_f = K\varepsilon^n\). A larger \(n\) means the flow stress climbs faster with strain.`},
{ch:9,lec:2,n:"7",q:"Would you prefer a metal with (high / low) yield strength and strength coefficient? Why?",a:"Low.",why:r`Lower \(Y\) and \(K\) give a lower flow stress (\(Y_f = K\varepsilon^n\)), so less force and power are needed to form the part.`},
{ch:9,lec:2,n:"8",q:"What is the effect of strain rate on the yield strength and strain hardening of metals?",a:"Higher strain rate raises the yield strength and increases the rate of strain hardening.",why:r`The slides say the yield strength, the strength coefficient \(C\), and the strain-rate sensitivity \(m\) all increase with strain rate:
\[Y_f = C\dot{\varepsilon}^m\]
The effect is strongest in hot working.`},
{ch:9,lec:2,n:"9",q:"What is the effect of temperature on the yield strength and strain hardening of metals?",a:"Higher temperature lowers yield strength, K, and n (less strain hardening), and raises strain to failure.",why:"How much they drop depends on the forming temperature relative to the recrystallization temperature."},
{ch:9,lec:2,n:"10",q:"True or false: average flow stress is used to estimate the force/power for a forming operation with large plastic deformation.",a:"True.",why:r`Flow stress keeps rising as the metal strain-hardens, so the average represents the whole deformation (rolling, extrusion, drawing):
\[\bar{Y}_f = \frac{K\varepsilon^n}{1 + n}\]
For the force at one instant (e.g. open-die forging at a given height), use the flow stress at that strain instead.`},
{ch:9,lec:2,n:"11",q:"Compare cold, warm, and hot working: (a) forming temperature, (b) extent of plastic deformation, (c) surface finish, (d) use in fatigue applications.",a:"(a) Cold: RT to 0.3Tm. Warm: 0.3Tm to TR (≈0.5Tm). Hot: TR to Tm. (b) Cold least (annealing needed between passes), warm more, hot the most. (c) Cold best, hot worst (oxide scale), warm in between. (d) Cold-worked parts are best for fatigue (strain hardened, smooth surface, e.g. thread rolling). Hot-worked parts are worst.",why:"Hot working gives large shape changes with low force but poor accuracy and finish. Cold working gives strength, finish, and tolerance but limited deformation.",chk:"Warm working's finish and the fatigue ranking are reasoned from the slides' pros/cons lists. Confirm against your notes."},
{ch:9,lec:2,n:"12",q:"Dynamic recrystallization occurs during (cold / warm / hot) forming.",a:"Hot forming.",why:"Above TR the metal recrystallizes while it deforms, so no annealing is needed between passes."},
{ch:9,lec:2,n:"13",q:"What is the effect of friction between the work part and the tool during metal forming?",a:"It reduces metal flow, increases force and power, and increases tool wear. It is worse in hot working.",why:"Lubricants are used to reduce it. Exception: rolling needs friction to pull the work into the roll gap."},
// ---------- Ch 10 Metal forming processes · Lecture 1 (rolling, forging) · Questions for interaction ----------
{ch:10,lec:1,n:"1",q:"Can rolling occur with no friction between the blank and the rolls?",a:"No.",why:r`Friction is what pulls the work into the roll gap. The maximum draft is:
\[d_{max} = \mu^2R\]
So \(\mu = 0\) gives \(d_{max} = 0\).`},
{ch:10,lec:1,n:"2",q:"What type of force is encountered during rolling?",a:"Compressive.",why:"Two opposing rolls squeeze the work to reduce its thickness. Friction at the roll surface also drags the work into the gap."},
{ch:10,lec:1,n:"3",q:"True or false: draft per rolling pass has a maximum limit.",a:"True.",why:r`\[d_{max} = \mu^2R\]
A larger draft can't be pulled into the gap. Each pass must have \(d \le d_{max}\).`},
{ch:10,lec:1,n:"4",q:"How would you minimize rolling force/power?",a:"Hot roll, keep the draft per pass below d_max (smaller drafts), use smaller-radius rolls, and reduce roll speed.",why:r`\[F &= \bar{Y}_fwL \\ L &= \sqrt{Rd} \\ P &= 2\pi NFL\]
- Smaller \(R\) or \(d\) shortens the contact length \(L\).
- Lower \(N\) lowers power.
- Hot rolling lowers \(\bar{Y}_f\).`},
{ch:10,lec:1,n:"5",q:"What do you do if the required thickness reduction is more than the draft per pass?",a:"Use several passes, each with draft ≤ d_max (often equal drafts). If cold rolling, anneal between passes, or hot roll instead.",why:r`Example: 50 → 25 mm with \(R = 350\) mm and \(\mu = 0.15\):
\[d_{max} = 0.15^2(350) = 7.875\text{ mm}\]
So at least 4 passes of 6.25 mm each are needed.`},
{ch:10,lec:1,n:"6",q:"How does hot rolling differ from cold rolling?",a:"Hot: above TR, large reductions at lower force, dynamic recrystallization, isotropic properties, but scale, poorer finish and tolerance. Cold: below 0.3Tm, small reductions at higher force, gives strength (strain hardening), good surface finish, and tight tolerance.",why:"Hot rolling does the big thickness reductions. Cold rolling finishes the part."},
{ch:10,lec:1,n:"7",q:"(Hot / Cold) rolling is used to obtain the required strength, surface finish, and tolerance in the final part.",a:"Cold rolling.",why:"Strain hardening raises strength, and with no oxide scale you get good finish and accuracy."},
{ch:10,lec:1,n:"8",q:"Name one advantage and one disadvantage of hot rolling.",a:"Advantage: large thickness reduction with lower force and no annealing between passes. Disadvantage: poorer surface finish (scale) and lower dimensional accuracy.",why:"Other disadvantages: higher total energy (heating) and shorter tool life."},
{ch:10,lec:1,n:"9",q:"Do you use instantaneous or average flow stress to find roll force?",a:"Average flow stress.",why:r`\[F &= \bar{Y}_fwL \\ \bar{Y}_f &= \frac{K\varepsilon^n}{1 + n} \\ \varepsilon &= \ln\frac{t_0}{t_f}\]
The strain builds up across the whole contact length.`},
{ch:10,lec:1,n:"10",q:"Order flashless, open-die, and impression-die forging by (a) constraint on plastic deformation and (b) force required.",a:"(a) Constraint: open-die < impression-die < flashless. (b) Force: same order, open-die < impression-die < flashless.",why:"Open-die only restricts top and bottom. In impression-die, the flash restricts flow and pressure builds to fill the cavity. Flashless fully encloses the work.",chk:"Confirm the force order against the shape-factor values in your notes."},
{ch:10,lec:1,n:"11",q:"Complex shapes are made by (impression-die / open-die) forging.",a:"Impression-die forging.",why:"The die cavity holds the part shape. Rising pressure once the flash forms pushes metal into the fine details."},
{ch:10,lec:1,n:"12",q:"(Open-die / impression-die) forging gives near-net shape.",a:"Impression-die forging.",why:"Open-die forging only makes simple intermediate shapes. Impression-die parts are near-net and need trimming/machining. Flashless (precision) forging gives net shape."},
{ch:10,lec:1,n:"13",q:"(Impression-die / Flashless) forging produces scrap.",a:"Impression-die forging.",why:"The flash is trimmed off as scrap. Flashless forging needs exact control of the starting volume, so there is no flash."},
// ---------- Ch 10 Metal forming processes · Lecture 2 (extrusion, drawing, cutting) · Questions for interaction ----------
{ch:10,lec:2,n:"14",q:"(Direct / Indirect) extrusion needs higher extrusion force. Explain.",a:"Direct extrusion.",why:r`In direct extrusion the billet slides along the container wall, adding friction pressure:
\[p_f = \bar{Y}_f\frac{2L}{D_0}\]
In indirect extrusion the die is on the ram and the billet doesn't move relative to the container, so only die-billet friction remains.`},
{ch:10,lec:2,n:"15",q:"True or false: there is no friction during indirect extrusion.",a:"False.",why:r`Container-billet friction is gone, but there is still friction between the die and the billet. It is included in Johnson's equation:
\[\varepsilon_x = a + b\ln r_x\]`},
{ch:10,lec:2,n:"16",q:"Would you choose a low, high, or optimal die angle for extrusion?",a:"Optimal (chosen by experience).",why:"A low angle gives a long die contact and more friction. A high angle gives more redundant (inhomogeneous) deformation and raises the risk of centerburst.",chk:"The slides only say 'optimal by experience'. The low/high reasoning is from the textbook figure."},
{ch:10,lec:2,n:"17",q:"(Cylindrical / irregular) cross-sections need higher extrusion force.",a:"Irregular.",why:r`The shape factor is:
\[k_x = 0.98 + 0.02\left(\frac{C_x}{C_c}\right)^{2.25}\]
- \(C_x\) = the shape's perimeter
- \(C_c\) = perimeter of a circle with the same area
A circle gives \(k_x \approx 1\). Any other shape has a longer perimeter, so \(k_x > 1\).`},
{ch:10,lec:2,n:"18",q:"In hydrostatic extrusion, (container-billet / die-billet) friction is eliminated.",a:"Container-billet friction.",why:"The billet is surrounded by pressurized fluid, so it never rubs on the container wall."},
{ch:10,lec:2,n:"19",q:"Force is lower in (extrusion / bar drawing).",a:"Bar drawing.",why:"Drawing pulls the work through the die. The draw stress must stay below the yield strength of the drawn bar, so only small reductions per pass are possible. Extrusion pushes in compression and allows very large reductions, which take very high ram force.",chk:"Reasoned from the process mechanics. Confirm the expected answer."},
{ch:10,lec:2,n:"20",q:"Would you prefer tube sinking or tube drawing? Why?",a:"Tube drawing (with a mandrel) when the inside diameter and wall thickness matter.",why:"Tube sinking has no mandrel, so it reduces the outside diameter but leaves the inside diameter and wall thickness uncontrolled. A fixed or floating mandrel sets both. Sinking is simpler when only the outside diameter matters.",chk:"The slides show the three methods as figures only. Confirm against your notes."},
{ch:10,lec:2,n:"21",q:"Plastic deformation is localized in (cutting / wire drawing).",a:"Cutting.",why:"Sheet metal cutting deforms only the thin band between the punch and die edges. Wire drawing deforms the whole cross-section."},
{ch:10,lec:2,n:"22",q:"(Shear / Tensile) failure needs lower applied stress, and (shear / tensile) failure gives a better fracture-surface finish.",a:"Shear and shear.",why:r`Shear strength is \(S \approx 0.7\,TS\), so shear failure needs less stress. Shear failure also leaves a smoother cut than tensile fracture.`},
{ch:10,lec:2,n:"23",q:"What is the difference between (a) punching and slotting, (b) shearing and cut-off, (c) blanking and fine blanking, (d) cut-off and parting?",a:"(a) Punching cuts a round/closed hole (the slug is scrap). Slotting punches an elongated or rectangular hole. (b) Shearing cuts along a straight line to divide large sheets. Cut-off separates parts from a strip with a single cut that can follow the part outline, with no scrap. (c) Blanking cuts a closed outline with normal clearance. Fine blanking uses very small clearance for a smooth, straight edge and close tolerance. (d) Cut-off makes one cut with no scrap. Parting cuts with a punch that has two edges, leaving a scrap strip between parts.",why:"All of these cut by shearing between two cutting edges.",chk:"The slides show slotting, cut-off, and parting as figures only. The definitions are from the textbook."},
{ch:10,lec:2,n:"24",q:"Which die parameter decides whether cutting succeeds?",a:"Clearance.",why:r`Clearance is \(c = A_ct\). Too little or too much gives poor edges and burrs.
- Blanking: punch = \(D_b - 2c\), die = \(D_b\)
- Hole punching: punch = \(D_h\), die = \(D_h + 2c\)`},
// ---------- Ch 10 Metal forming processes · Lecture 3 (bending, deep drawing, other) · Questions for interaction ----------
{ch:10,lec:3,n:"1",q:"True or false: plastic deformation increases as the bend angle increases.",a:"True.",why:"Plastic deformation starts at the inner and outer surfaces. With more bending the plastic region grows and the elastic core shrinks."},
{ch:10,lec:3,n:"2",q:"Edge bending needs (lower / higher) force than V-bending.",a:"Lower.",why:r`\[F = \frac{k_{bf}\,TS\,wt^2}{D}\]
\(k_{bf} = 0.33\) for edge bending vs 1.33 for V-bending, about 1/4 of the force. Edge bending has a higher production rate but costlier tooling.`},
{ch:10,lec:3,n:"3",q:"Springback compensation strategies include ______.",a:"Overbending and bottoming.",why:"Overbending: make the punch angle and radius smaller than specified (e.g. bend to 88° to get 90° after springback). Bottoming: squeeze the bend at the end of the stroke to plastically deform it."},
{ch:10,lec:3,n:"4",q:"For a given sheet thickness, bend radius is (directly / inversely) proportional to material ductility.",a:"Inversely.",why:"A more ductile metal can be bent to a smaller radius (smaller R/t) without cracking on the outside surface."},
{ch:10,lec:3,n:"5",q:"How is drawing different from deep drawing?",a:"Both form a blank into a cup. Deep drawing is when the cup depth is greater than its diameter. Shallow drawing is when the depth is less than the diameter.",why:"The analysis (draw ratio, blank holder force) is the same for both.",chk:"The slides treat them together. This depth-vs-diameter split is the textbook definition."},
{ch:10,lec:3,n:"6",q:"Why is blank holder force needed? Would you choose low, high, or optimal blank holder force? Why?",a:"It stops the flange from wrinkling. Choose optimal.",why:"As the flange is drawn in, its circumference shrinks (l0 > l), so it thickens under compression and a thin blank buckles (wrinkles). Too low a force lets it wrinkle. Too high a force stops the flange from flowing into the die, so the wall stretches and tears. The optimum depends on friction, lubricant, and thickness."},
{ch:10,lec:3,n:"7",q:"As thickness-to-blank-diameter ratio increases, the chance of wrinkling (increases / decreases).",a:"Decreases.",why:"A thicker blank resists buckling. For drawing without wrinkling, t/Db ≥ 0.01."},
{ch:10,lec:3,n:"8",q:"Is drawing possible for a draw ratio greater than 2?",a:"Not in a single draw. Use multiple steps (redrawing or reverse drawing).",why:r`Limit for one draw:
\[DR = \frac{D_b}{D_p} \le 2\]
This is equivalent to a reduction \(r \le 0.5\). Reverse drawing needs less force than redrawing.`},
{ch:10,lec:3,n:"9",q:"What is earing? How do you eliminate it?",a:"Wavy 'ears' on the rim of a drawn cup, caused by anisotropy in the sheet. Eliminate it by reducing the anisotropy of the blank.",why:"The sheet deforms more in some directions than others, so the rim height varies around the cup. The ears are usually trimmed off."},
{ch:10,lec:3,n:"10",q:"What are the advantages of hydroforming?",a:"Deeper draws than conventional deep drawing, higher strength from heavy strain hardening, and complex tube shapes.",why:"A hydraulic fluid at around 100 MPa pushes the sheet or tube into the die."},
{ch:10,lec:3,n:"11",q:"How does the force in rolling differ from the force in roll forming?",a:"Rolling uses compression to reduce thickness. Roll forming uses bending to shape the sheet, with thickness essentially unchanged.",why:"Roll forming passes the sheet through several pairs of shaped rolls in sequence to make channels, gutters, siding, and seamed tubes."},
// ---------- Ch 11 Fundamentals of machining · From the slides ----------
{ch:11,lec:1,n:"1",q:"What is machining? Give its advantages and disadvantages.",a:"A material removal process in which a sharp-tipped tool removes excess material to produce the desired shape. Pros: most versatile for shapes and features, works on many materials, better tolerances than net or near-net shape processes, good surface finish. Cons: wastes material, time consuming.",why:"That is why machining usually follows a near-net shape process (casting, forging) and only finishes the critical features."},
{ch:11,lec:1,n:"2",q:"How are material removal processes classified?",a:"By what removes the material: a sharp tool (conventional machining: turning, drilling, milling, shaping, planing, broaching, sawing), abrasive particles (grinding and related processes), and nontraditional processes (water jet cutting, electrical such as EDM, laser).",why:"The course covers conventional machining (Ch 20–23) and abrasive processes (Ch 24)."},
{ch:11,lec:1,n:"3",q:"What are the primary and secondary motions in machining, and what else sets the final geometry?",a:"Primary motion = cutting speed v (mm/s). Secondary motion = feed f (mm/rev or mm). Together with the depth of cut d and the tool shape, they give the part geometry.",why:"The relative motion between tool and work does the cutting. The tool shape matters most in forming operations."},
{ch:11,lec:1,n:"4",q:"What are the functions of a machine tool?",a:"Hold the workpart, position the tool relative to the work, and provide the required speed, feed and depth of cut.",why:"Examples: a conventional lathe, or a CNC machine that can do one or several operations at the same time or in sequence."},
{ch:11,lec:1,n:"5",q:"What is the orthogonal cutting model?",a:"A 2-D model of cutting in which the cutting edge is perpendicular to the direction of the cutting speed. The real 3-D process is modeled in 2-D.",why:"The chip forms by shearing along a single shear plane at angle φ to the cut surface. It gives the chip ratio, shear strain and force relations."},
{ch:11,lec:1,n:"6",q:"Define chip ratio r and give the equation for the shear plane angle φ.",a:r`\[r = \frac{t_0}{t_c} = \frac{\sin\phi}{\cos(\phi - \alpha)}\]
It is always less than 1. The shear plane angle is:
\[\tan\phi = \frac{r\cos\alpha}{1 - r\sin\alpha}\]`,why:r`- \(t_0\) = chip thickness before the cut (uncut)
- \(t_c\) = deformed chip thickness
- \(\alpha\) = rake angle, which can be positive, zero or negative
The chip is always thicker than the uncut layer, so \(r < 1\).`,mis:r`Inverting the ratio (\(t_c/t_0\)), which gives \(r > 1\).`},
{ch:11,lec:1,n:"7",q:"Give the shear strain equation in the orthogonal cutting model.",a:r`\[\gamma = \tan(\phi - \alpha) + \cot\phi\]`,why:r`From the shear plane geometry:
\[\gamma = \frac{AC}{BD} = \frac{AD + DC}{BD}\]`},
{ch:11,lec:1,n:"8",q:"Turning: v = 1.8 m/s, f = 0.3 mm/rev, d = 2.6 mm, rake angle 8°, deformed chip thickness 0.56 mm. Find φ, γ and RMR.",a:r`\(\phi \approx 29.8°\)
\(\gamma \approx 2.14\)
\(RMR = 1404\) mm³/s`,why:r`1. Chip ratio, with \(t_0 = f = 0.30\) mm:
\[r = \frac{0.30}{0.56} = 0.536\]
2. Shear plane angle:
\[\tan\phi = \frac{0.536\cos 8°}{1 - 0.536\sin 8°} = 0.574\]
3. Shear strain:
\[\gamma &= \cot 29.8° + \tan 21.8° \\ &= 1.746 + 0.400\]
4. Removal rate:
\[RMR = vfd = 1800(0.3)(2.6)\]`,mis:"Forgetting to convert v to mm/s for RMR."},
{ch:11,lec:1,n:"9",q:"How does real chip formation differ from the orthogonal model?",a:"Primary shear happens over a zone, not a single plane. A secondary shear zone forms in the chip from chip-tool friction. The chip type also depends on the work material and cutting conditions.",why:"The model is an approximation that is still useful for estimating forces."},
{ch:11,lec:1,n:"10",q:"Name the four chip types and the conditions that produce each.",a:"Discontinuous: brittle materials, low speed, high tool-chip friction, large feed and depth. Continuous: ductile materials, high speed, small feed and depth (chip breakers break it up). Continuous with built-up edge (BUE): ductile materials, low–medium speed, friction builds up work material on the tool edge, which breaks off. Serrated: hard-to-machine metals (titanium, stainless steel, Ni superalloys) at high speed, with cyclic high and low shear strain.",why:"Long continuous chips are a hazard and tangle, hence chip breakers. BUE fragments hurt the surface finish.",chk:"The slide text lists the conditions without the chip names attached; confirm the pairing against the figure."},
{ch:11,lec:1,n:"11",q:"What forces act on the chip in orthogonal cutting, and how are μ and the shear stress found from them?",a:r`From the tool: friction force \(F\) along the rake face and normal force \(N\).
\[\mu = \frac{F}{N} = \tan\beta\]
From the work: shear force \(F_s\) on the shear plane and normal force \(F_n\).
\[\tau = \frac{F_s}{A_s} = \frac{F_s\sin\phi}{wt_0}\]
\(\beta\) is the friction angle.`,why:r`The shear plane area is:
\[A_s = wl_s = \frac{wt_0}{\sin\phi}\]
Shearing happens when \(\tau\) reaches the shear strength \(\tau_u\) of the work.`},
{ch:11,lec:1,n:"12",q:"Give F, N, F_s and F_n in terms of the measured cutting force F_c and thrust force F_t.",a:r`\[F &= F_c\sin\alpha + F_t\cos\alpha \\ N &= F_c\cos\alpha - F_t\sin\alpha \\ F_s &= F_c\cos\phi - F_t\sin\phi \\ F_n &= F_c\sin\phi + F_t\cos\phi\]`,why:r`Only \(F_c\) and \(F_t\) can be measured (tool dynamometer). The others are resolved from them using the rake angle \(\alpha\) and the shear plane angle \(\phi\).`},
{ch:11,lec:1,n:"13",q:"If the shear strength of the work is known, how do you predict F_c and F_t?",a:r`\[F_c &= \frac{F_s\cos(\beta - \alpha)}{\cos(\phi + \beta - \alpha)} \\ F_t &= \frac{F_s\sin(\beta - \alpha)}{\cos(\phi + \beta - \alpha)}\]
with \(F_s = \tau_uA_s\).`,why:r`Shearing happens when \(\tau = \tau_u\), so:
\[F_s = \frac{\tau_uwt_0}{\sin\phi}\]`},
{ch:11,lec:1,n:"14",q:"Orthogonal cut: F_c = 1470 N, F_t = 1589 N, α = 5°, w = 5.0 mm, t₀ = 0.6 mm, r = 0.38. Find the shear strength of the work.",a:r`\(\tau \approx 96\) MPa`,why:r`1. Shear plane angle:
\[\tan\phi = \frac{0.38\cos 5°}{1 - 0.38\sin 5°}\]
so \(\phi = 21.38°\).
2. Shear force:
\[F_s &= 1470\cos 21.38° \\ &\quad - 1589\sin 21.38° \\ &= 789.6\text{ N}\]
3. Shear stress:
\[\tau &= \frac{F_s\sin\phi}{wt_0} \\ &= \frac{789.6(0.3646)}{3.0} \\ &= 95.95\text{ MPa}\]`},
{ch:11,lec:1,n:"15",q:"Same cut (F_c = 1470 N, F_t = 1589 N, α = 5°). Find μ and the friction angle β from the forces.",a:r`\(\mu \approx 1.29\), \(\beta \approx 52.2°\)`,why:r`1. Friction force:
\[F &= 1470\sin 5° + 1589\cos 5° \\ &= 1711.1\text{ N}\]
2. Normal force:
\[N &= 1470\cos 5° - 1589\sin 5° \\ &= 1325.9\text{ N}\]
3. Friction coefficient and angle:
\[\mu &= \frac{F}{N} = 1.29 \\ \beta &= \tan^{-1}1.29\]`},
{ch:11,lec:1,n:"16",q:"How is the Merchant equation derived, and what does it assume?",a:r`1. Write the shear stress on the shear plane:
\[\tau = \frac{(F_c\cos\phi - F_t\sin\phi)\sin\phi}{wt_0}\]
2. Set \(\frac{d\tau}{d\phi} = 0\). That gives:
\[\phi = 45° + \frac{\alpha}{2} - \frac{\beta}{2}\]
It assumes the shear strength doesn't change with temperature or strain rate.`,why:r`Shear happens on the plane where the shear stress is largest, which is the \(\phi\) that maximizes \(\tau\).`},
{ch:11,lec:1,n:"17",q:"For the cut with φ = 21.38° and α = 5°, what friction angle does the Merchant equation predict? Does it agree with the forces?",a:r`\(\beta \approx 52.2°\), so \(\mu = \tan\beta \approx 1.29\). Yes, it matches the value from the measured forces.`,why:r`\[21.38 &= 45 + \frac{5}{2} - \frac{\beta}{2} \\ \beta &= 2(47.5 - 21.38) \\ &= 52.24°\]`},
{ch:11,lec:1,n:"18",q:"Give the cutting power, gross power and horsepower equations.",a:r`Cutting power and gross power:
\[P_c = F_cv, \quad P_g = \frac{P_c}{E}\]
Horsepower, with \(P_c\) in W:
\[HP_c = \frac{P_c}{745.7}\]
Horsepower, with \(P_c\) in ft-lb/min:
\[HP_c = \frac{P_c}{33,000}\]
\(E\) = mechanical efficiency.`,why:r`\(P_g\) is what the machine motor must supply, so it is always larger than \(P_c\).`},
{ch:11,lec:1,n:"19",q:"What is unit power (specific energy), and how do you get it?",a:r`\[P_u = U = \frac{F_cv}{vwt_0} = \frac{P_c}{RMR}\]
in J/mm³ (N·m/mm³) or in-lb/in³. Unit horsepower:
\[HP_u = \frac{HP_c}{RMR}\]`,why:r`It is the energy to remove a unit volume of material, so required power = \(P_u \times RMR\).`},
{ch:11,lec:1,n:"20",q:"When must the tabulated unit power be corrected, and by what factors?",a:r`- Worn tool: multiply by 1.10 (fine machining) or 1.25 (rough machining).
- Chip thickness other than 0.25 mm (0.010 in): multiply by the correction factor
\[CF = K_{cf}\,t_0^{-0.21}\]
\(K_{cf} = 0.75\) with \(t_0\) in mm, or 0.38 with \(t_0\) in inches.`,why:r`Table values are for a sharp tool at one chip thickness, speed and rake angle. Thicker chips need less energy per unit volume, so \(CF < 1\) for \(t_0\) above 0.25 mm.`},
{ch:11,lec:1,n:"21",q:"Rough turning on a 20 hp lathe (E = 92%): v = 375 ft/min, f = 0.030 in/rev, d = 0.150 in, HP_u = 1.3 hp/(in³/min) for a sharp tool. Can the job be done?",a:"No. It needs about 20.9 hp but only 18.4 hp is available.",why:r`1. Correct the unit horsepower:
\[CF &= 0.38(0.030)^{-0.21} = 0.794 \\ HP_u &= 1.3(0.794) = 1.03\]
2. Removal rate:
\[RMR &= 375(12)(0.030)(0.150) \\ &= 20.25\text{ in}^3\text{/min}\]
3. Power required:
\[20.25(1.03) = 20.9\text{ hp}\]
4. Power available:
\[0.92(20) = 18.4\text{ hp}\]`,mis:"Comparing to the full 20 hp instead of 0.92 × 20."},
{ch:11,lec:1,n:"22",q:"Where does most of the machining energy go, and why is that a problem?",a:"Into heat in the tool, chip and workpart. It shortens tool life, hot chips are a safety hazard, and thermal expansion causes dimensional errors.",why:"Cutting fluids are used to lower the temperature of the part and tool."},
{ch:11,lec:1,n:"23",q:"Give Cook's equation and Trigger's relationship for cutting temperature.",a:r`Cook:
\[\Delta T = \frac{0.4U}{\rho C}\left(\frac{vt_0}{K}\right)^{0.333}\]
- \(U\) = specific energy
- \(\rho C\) = volumetric specific heat
- \(K\) = thermal diffusivity
Trigger (measured with a tool-chip thermocouple):
\[T = Kv^m\]`,why:"Both show the tool-chip interface temperature rising with cutting speed."},
{ch:11,lec:1,n:"24",q:"Orthogonal cut: ρC = 110 in-lb/in³-°F, K = 0.140 in²/s, v = 350 ft/min, t₀ = 0.008 in, w = 0.100 in, F_c = 200 lb, ambient 70 °F. Find the cutting temperature.",a:r`\(T \approx 1512\) °F`,why:r`1. Convert the speed: \(v = 70\) in/s.
2. Specific energy:
\[U &= \frac{F_c}{wt_0} = \frac{200}{0.1(0.008)} \\ &= 250,000\text{ in-lb/in}^3\]
3. Temperature rise:
\[\Delta T &= \frac{0.4U}{\rho C}\left(\frac{vt_0}{K}\right)^{0.333} \\ &= 909(4)^{0.333} \\ &= 909(1.587) \approx 1442\text{ °F}\]
4. Add the ambient temperature:
\[T = 70 + 1442\]`,mis:"Leaving v in ft/min, which doesn't match K in in²/s."},
// ---------- Ch 11 Fundamentals of machining · Questions for interaction ----------
{ch:11,lec:2,n:"1",q:"What are the three cutting conditions?",a:"Cutting speed v (mm/s), feed f (mm or mm/rev), and depth of cut d (mm).",why:r`Together they set the rate of material removal, in mm³/s:
\[RMR = vfd\]`},
{ch:11,lec:2,n:"2",q:"What is the role of the relief angle?",a:"It gives clearance between the tool's flank and the newly machined surface, so the tool doesn't rub on the work.",why:"Rubbing would add friction, heat and flank wear and spoil the surface finish.",chk:"The slides only show the tool geometry figure. Confirm the definition against your notes."},
{ch:11,lec:2,n:"3",q:"What are the advantages and disadvantages of a high material removal rate? How do you mitigate the disadvantages?",a:"Pro: shorter machining time and lower cost. Cons: more power, faster tool wear, rougher surface finish. Mitigate with roughing cuts (high RMR) followed by finishing cuts (good surface), and cutting fluid to cool the tool and part and extend tool life.",why:r`\(RMR = vfd\), so raising any of the three raises the force or power and the heat.`},
{ch:11,lec:2,n:"4",q:"In machining, material is removed by (shear / tensile) failure. Why?",a:"Shear.",why:"Shear strength τ_u is lower than UTS, so shear failure needs less force. The sheared surface is also smoother than a tensile fracture, which gives better surface finish."},
{ch:11,lec:2,n:"5",q:"(Cutting / Shear) force is measurable during machining.",a:"Cutting force (along with the thrust force).",why:r`\(F_c\) and \(F_t\) act on the tool and can be measured with a dynamometer. The shear force on the shear plane is calculated:
\[F_s = F_c\cos\phi - F_t\sin\phi\]`},
{ch:11,lec:2,n:"6",q:"The shear plane angle depends on ______.",a:"The rake angle α and the friction angle β.",why:r`Merchant equation:
\[\phi = 45° + \frac{\alpha}{2} - \frac{\beta}{2}\]`},
{ch:11,lec:2,n:"7",q:"Why is a high shear plane angle preferred? How do you maximize it?",a:"A larger φ gives a smaller shear plane area, so lower shear force, lower power and less temperature rise. Maximize it by increasing the rake angle (tool design) and lowering the friction angle (lubrication / cutting fluid).",why:r`\[\phi &= 45° + \frac{\alpha}{2} - \frac{\beta}{2} \\ F_s &= \tau_uA_s \\ A_s &= \frac{wt_0}{\sin\phi}\]`},
{ch:11,lec:2,n:"8",q:"Would you prefer a positive or negative rake angle on the cutting tool? Why?",a:"Positive, where the tool can take it: it raises φ, so cutting force, power and temperature drop.",why:"A negative rake gives a smaller φ and higher forces, but a stronger, blunter cutting edge. It is used for brittle tool materials (carbides, ceramics) and interrupted cuts.",chk:"The slides only show positive and negative rake tools. The negative-rake use case is from the textbook."},
{ch:11,lec:2,n:"9",q:"(Increase / Decrease) in each of these raises cutting force: (i) rake angle, (ii) tool-part friction, (iii) shear strength of the work.",a:"(i) Decrease. (ii) Increase. (iii) Increase.",why:r`- Lower \(\alpha\) or higher \(\beta\) lowers \(\phi\) (Merchant), which enlarges the shear area.
- Higher \(\tau_u\) raises \(F_s = \tau_uA_s\) directly.
\(F_c\) rises with \(F_s\).`},
{ch:11,lec:2,n:"10",q:"Increasing cutting speed (increases / decreases) cutting power.",a:"Increases.",why:r`\[P_c = F_cv\]
The cutting force stays roughly the same, so power rises with speed.`,chk:"F_c falls slightly at higher speed. Confirm the expected answer."},
{ch:11,lec:2,n:"11",q:"Larger feed and a dull tool (increase / decrease) cutting power.",a:"Increase.",why:r`- Larger feed means a thicker uncut chip \(t_0\), so a larger \(F_c\). Energy per unit volume drops a little, since \(CF = K_{cf}\,t_0^{-0.21}\).
- A dull tool raises unit power by 1.10–1.25.`},
{ch:11,lec:2,n:"12",q:"The temperature of the part and tool (increases / decreases) with cutting speed.",a:"Increases.",why:r`Cook:
\[\Delta T \propto \left(\frac{vt_0}{K}\right)^{0.333}\]
Trigger:
\[T = Kv^m\]`},
// ---------- Ch 12 Machining operations · Lecture 1 slides ----------
{ch:12,lec:1,n:"1",q:"Distinguish rotational and non-rotational machined parts, with examples of operations.",a:"Rotational: geometry made by rotating the part or using a rotating tool (turning, boring, drilling). Non-rotational: geometry made by moving the part past a rotating or translating tool (milling, shaping, planing, sawing).",why:"Rotational parts are cylindrical or disk-shaped; non-rotational parts are block or plate-like."},
{ch:12,lec:1,n:"2",q:"Give two operations that combine forming and generating, and explain how.",a:"Thread cutting: the pointed tool shape gives the thread form and the feed motion generates the helix. Slot milling: the cutter width sets the slot width and the feed motion generates the slot.",why:"Part of the shape comes from the tool (forming) and part from the feed path (generating)."},
{ch:12,lec:1,n:"3",q:"Give the turning equations for spindle speed, feed rate and final diameter.",a:r`Spindle speed (rev/min):
\[N = \frac{v}{\pi D_0}\]
Feed rate (mm/min):
\[f_r = Nf\]
Final diameter:
\[D_f = D_0 - 2d\]`,why:r`Turning uses a single-point tool fed parallel to the part's axis of rotation on a lathe or CNC machine. Depth of cut comes off each side, hence \(2d\).`},
{ch:12,lec:1,n:"4",q:"Give the turning machining time, with and without approach and overtravel.",a:r`\[T_m = \frac{L}{f_r} = \frac{\pi D_0L}{fv}\]
For the actual time, replace \(L\) with \(L + a + b\), where \(a\) = approach distance and \(b\) = overtravel. So the actual time is longer.`,why:r`For turning, \(RMR = vfd\).`},
{ch:12,lec:1,n:"5",q:"A 125 mm diameter, 400 mm long part is turned at v = 2.50 m/s, f = 0.4 mm/rev, d = 3.00 mm. Find the cutting time and RMR.",a:r`\(T_m \approx 157\) s (2.62 min)
\(RMR = 3000\) mm³/s`,why:r`1. Spindle speed:
\[N = \frac{2.50}{\pi(0.125)} = 6.366\text{ rev/s}\]
2. Feed rate:
\[f_r = 6.366(0.40) = 2.55\text{ mm/s}\]
3. Cutting time:
\[T_m = \frac{400}{2.55} = 157\text{ s}\]
4. Removal rate:
\[RMR = 2500(0.40)(3.00)\]`},
{ch:12,lec:1,n:"6",q:"Classify these turning-related operations as generating (G) or forming (F): facing, taper turning, chamfering, cutoff, threading, boring.",a:"Facing G, taper turning G. Chamfering F, cutoff F, threading F, boring F.",why:"Classification as marked on the slide (Fig. 21.6). All are done on a lathe with a single-point or form tool."},
{ch:12,lec:1,n:"7",q:"How does boring differ from drilling?",a:"In boring the part rotates and a single-point tool translates to enlarge an existing hole. Drilling makes a new hole with a rotating multi-edge drill.",why:"Boring is basically internal turning."},
{ch:12,lec:1,n:"8",q:"What are typical drill helix angles and the point angle?",a:"Helix: 15–20° for brass and polymers, 25–30° for steel and cast iron, 30–40° for aluminum. Point angle ≈ 118°.",why:"The machine tool is a drill press; the tool is a twist drill (drill bit)."},
{ch:12,lec:1,n:"9",q:"Give the drilling equations for approach, machining time (through and blind holes) and RMR.",a:r`Approach:
\[A = 0.5D\tan\left(90° - \frac{\theta}{2}\right)\]
Through hole and blind hole:
\[T_m = \frac{t + A}{f_r}, \quad T_m = \frac{d + A}{f_r}\]
Removal rate:
\[RMR = \frac{\pi D^2f_r}{4}\]`,why:r`- \(\theta\) = point angle
- \(t\) = work thickness
- \(d\) = hole depth
\[f_r = Nf, \quad N = \frac{v}{\pi D}\]`},
{ch:12,lec:1,n:"10",q:"Blind hole 60 mm deep with a 12.7 mm drill, point angle 118°, v = 15 m/min, f = 0.20 mm/rev. Find the cutting time and RMR.",a:r`\(T_m \approx 0.849\) min
\(RMR \approx 9526\) mm³/min`,why:r`1. Spindle speed:
\[N = \frac{15,000}{\pi(12.7)} = 376\text{ rev/min}\]
2. Feed rate: \(f_r = 75.19\) mm/min
3. Approach:
\[A = 6.35\tan 31° = 3.82\text{ mm}\]
4. Cutting time:
\[T_m = \frac{60 + 3.82}{75.19}\]
5. Removal rate:
\[RMR = 0.25\pi(12.7)^2(75.19)\]`},
{ch:12,lec:1,n:"11",q:"What do reaming, tapping, counterboring, countersinking, center drilling and spot facing do?",a:"Reaming: slightly enlarges a hole for better tolerance and finish. Tapping: cuts internal threads. Counterboring: stepped hole, larger diameter at the top (for a bolt head). Countersinking: cone-shaped step (for a flat-head screw). Center drilling: a starting hole to locate the drill accurately. Spot facing: machines a flat seat around the hole.",why:"All are operations related to drilling (Fig. 21.14).",chk:"The slide shows only pictures; the definitions are from the textbook."},
{ch:12,lec:1,n:"12",q:"Describe milling.",a:"The work is fed past a rotating cylindrical tool with multiple cutting edges (teeth). The cutter's axis of rotation is perpendicular to the feed direction. It mostly makes flat surfaces, but other shapes follow from the tool path.",why:"Tool: milling cutter. Machine: milling machine."},
{ch:12,lec:1,n:"13",q:"Name the types of peripheral milling and of face milling.",a:"Peripheral: slab, slotting, side, straddle, form and thread milling. Face: conventional face, partial face, end, profile, pocket milling and surface contouring (die sinking).",why:"Peripheral cutters cut with teeth on the outside; face cutters have teeth on the end and the periphery."},
{ch:12,lec:1,n:"14",q:"Give the milling equations for feed rate, RMR, approach distance and machining time.",a:r`\[N &= \frac{v}{\pi D} \\ f_r &= Nn_tf \\ RMR &= wf_rd \\ T_m &= \frac{L + A}{f_r}\]
\(n_t\) = number of teeth, \(f\) = chip load (mm/tooth).
Approach distance \(A\):
- Slab milling: \(\sqrt{d(D - d)}\)
- Face, centered: \(0.5\left(D - \sqrt{D^2 - w^2}\right)\)
- Face, offset: \(\sqrt{w(D - w)}\)`,why:r`The cutter must travel the extra approach distance \(A\) before it cuts the full width or depth.`},
{ch:12,lec:1,n:"15",q:"Face milling 6.0 mm off a 250 × 75 mm aluminum block, cutter centered, 4 teeth, D = 85 mm, v = 2.0 m/s, chip load 0.18 mm/tooth. Find the machining time and maximum RMR.",a:r`\(T_m \approx 50.6\) s (0.84 min)
\(RMR \approx 2426\) mm³/s`,why:r`1. Spindle speed:
\[N = \frac{2000}{\pi(85)} = 7.49\text{ rev/s}\]
2. Feed rate:
\[f_r = 7.49(4)(0.18) = 5.39\text{ mm/s}\]
3. Approach:
\[A &= 0.5\left(85 - \sqrt{85^2 - 75^2}\right) \\ &= 0.5(85 - 40) \\ &= 22.5\text{ mm}\]
4. Machining time:
\[T_m = \frac{250 + 22.5}{5.39}\]
5. Removal rate:
\[RMR = 75(6)(5.39)\]`},
{ch:12,lec:1,n:"16",q:"What are shaping and planing, and how do they differ?",a:"A single-point tool moves linearly relative to the work to cut a straight, flat surface. In shaping the tool moves; in planing the work moves.",why:"They give relatively rough surfaces at slow cutting speeds. Used for grooves, T-slots, dovetails and gear teeth."},
{ch:12,lec:1,n:"17",q:"How does broaching differ from shaping and planing?",a:"It uses an expensive multi-edge tool, gives a better surface finish, has a higher machining rate, and can make a wide variety of shapes (internal and external).",why:"Each tooth on the broach takes a slightly deeper cut than the one before."},
{ch:12,lec:1,n:"18",q:"What is sawing, and what are the three types?",a:"A multi-tooth tool moves linearly relative to the part to cut a narrow slit (slitting, contouring or parting off). Types: hacksaw, band saw, circular saw.",why:"Classified under 'other machining operations'."},
{ch:12,lec:1,n:"19",q:"Name three ways to machine screw threads.",a:"Threading by turning (simplest), threading with a die (manual or self-opening mechanized), and thread milling (for larger threads, more accurate and smoother).",why:"An example of the versatility of machining: one feature, several methods."},
{ch:12,lec:1,n:"20",q:"Compare form milling, gear hobbing and gear shaping for making gears.",a:"Form milling: one tooth at a time, low production rate, less expensive, cutter axis perpendicular to blank axis. Hobbing: several teeth at a time, medium–high production rate, more expensive, hob axis at an angle to the blank. Gear shaping: one tooth at a time, low rate, for large gears, cutter axis parallel to blank axis, reciprocating cutter.",why:"Gears can also be broached."},
{ch:12,lec:1,n:"21",q:"What attributes must machined parts have?",a:"Desired geometry, dimensional tolerance (depends on process, conditions, machine and tool), surface finish (depends on tool geometry and sharpness, and on speed, feed and depth), plus economic requirements: production rate (speed for minimum time per part) and cost (speed for minimum cost per part).",why:"These drive process planning and the choice of work material and tool."},
{ch:12,lec:1,n:"22",q:"How is the machinability index calculated? Work through both slide examples.",a:"MI = performance of the material relative to B1112 steel (MI = 1.00). Tool life at the same speed: 60 min vs 100 min gives MI = 0.6 (60%). Cutting speed at the same tool life: 146 vs 111 gives MI = 1.31 (131%).",why:"Other relative measures: tool wear, cutting force, power, cutting temperature, removal rate."},
{ch:12,lec:1,n:"23",q:"What properties must a cutting tool material have?",a:"Harder than the work, but also tough enough, with hot hardness and wear resistance (and acceptable cost) for the cutting conditions.",why:"Toughness ∝ σ_u·e_u, while hardness rises with σ_u and falls with e_u, so the two trade off. Higher hot hardness allows higher cutting speeds."},
{ch:12,lec:1,n:"24",q:"Write the Taylor tool life equation and give typical n values.",a:r`\[vT^n = C\]
\(T_{ref} = 1\) min if \(v\) and \(T\) use minutes, 60 s if seconds. Typical \(n\):
- HSS: 0.125
- Cemented carbide: 0.25
- Ceramics: 0.6`,why:r`Tool life is defined by an allowed flank wear. \(C\) (cutting speed for 1 min life) is higher for non-steel work: e.g. carbide 900 vs 500 m/min.`},
{ch:12,lec:1,n:"25",q:"What decides the tolerance of a machined part?",a:"Mainly the machine tool and the process. A sharper tool and a newer machine give tighter tolerance.",why:"Machining gives the best tolerances of all processes, but tighter tolerance costs more."},
{ch:12,lec:1,n:"26",q:"What are the three groups of factors that set surface roughness?",a:r`1. Geometric: operation type, tool nose radius and geometry, feed and speed.
\[R_i = \frac{f^2}{32NR}\]
2. Work material: built-up edge, chip entanglement, tearing, discontinuous chips, tool flank rubbing.
\[R_a = r_{ai}R_i\]
3. Vibration and machine tool: chatter, fixture deflection, backlash.`,why:"Chatter is reduced by adding stiffness or damping, running below resonance speeds, and lowering cutting forces."},
{ch:12,lec:1,n:"27",q:"Shaping ductile steel with an HSS tool: nose radius 4/64 in, v = 100 ft/min, feed 0.02 in/pass. r_ai = 1.9 at this speed. Find the surface roughness.",a:r`\(R_i = 200\) µin
\(R_a \approx 380\) µin`,why:r`\[R_i &= \frac{f^2}{32NR} = \frac{0.02^2}{32(0.0625)} \\ &= 0.0002\text{ in} \\ R_a &= 1.9(200)\]`},
// ---------- Ch 12 Machining operations · Lecture 2 slides ----------
{ch:12,lec:2,n:"1",q:"What decides each cutting condition: cutting fluid, depth, feed and speed?",a:"Fluid: the tool and the expected temperature rise. Depth: work geometry and operation sequence. Feed: tooling, roughing vs finishing, feed limits and surface finish. Speed: economics (maximum production rate or minimum cost).",why:"Depth and feed are set first; speed is the last variable, chosen for economics."},
{ch:12,lec:2,n:"2",q:"Write the total production time per part.",a:r`\[T_c = T_h + T_m + \frac{T_t}{n_p}\]`,why:r`- \(T_h\) = handling time
- \(T_m\) = machining time
- \(T_t\) = tool change time
- \(n_p\) = parts per tool = \(T/T_m\), where \(T\) is the tool life`},
{ch:12,lec:2,n:"3",q:"Give the cutting speed and tool life for maximum production rate.",a:r`\[v_{max} &= C\left[\frac{n}{1 - n}\cdot\frac{1}{T_t}\right]^n \\ T_{max} &= \left(\frac{1}{n} - 1\right)T_t\]`,why:r`Found by setting \(\frac{dT_c}{dv} = 0\), with \(T\) from Taylor and:
\[T_m = \frac{\pi DL}{fv}\]`},
{ch:12,lec:2,n:"4",q:"Write the cost per part, and define the tool cost per cutting edge.",a:r`\[C_c = C_oT_h + C_oT_m + \frac{C_oT_t + C_t}{n_p}\]
Tool cost per cutting edge:
\[C_t = \frac{P_t}{n_e}\]`,why:r`- \(C_o\) = machine + operator rate ($/min)
- \(P_t\) = price of the tool or insert
- \(n_e\) = cutting edges per insert`},
{ch:12,lec:2,n:"5",q:"Give the cutting speed and tool life for minimum cost per part.",a:r`\[v_{min} &= C\left[\frac{n}{1 - n}\cdot\frac{C_o}{C_oT_t + C_t}\right]^n \\ T_{min} &= \left(\frac{1}{n} - 1\right)\frac{C_oT_t + C_t}{C_o}\]`,why:r`Found by setting \(\frac{dC_c}{dv} = 0\). The tool cost \(C_t\) pushes the optimum to a longer tool life than \(T_{max}\).`},
{ch:12,lec:2,n:"6",q:"HSS tool turning steel, L = 350 mm, D = 75 mm, n = 0.13, C = 75 m/min, f = 0.4 mm/rev, C_o = $36/hr, C_t = $4.25, T_h = 3.0 min, T_t = 4.0 min. Find v, tool life, cycle time and cost for MAXIMUM PRODUCTION.",a:r`\(v_{max} \approx 48.9\) m/min
\(T_{max} \approx 26.8\) min
\(T_c \approx 7.88\) min/part
\(C_c \approx\) $5.44/part`,why:r`1. Cutting speed:
\[v = 75\left[\frac{0.13}{0.87}\cdot\frac{1}{4}\right]^{0.13}\]
2. Tool life:
\[T = \left(\frac{1}{0.13} - 1\right)4\]
3. Machining time:
\[T_m = \frac{\pi(75)(350)}{0.4(48,910)} = 4.22\text{ min}\]
4. Parts per tool, rounded down to 6:
\[n_p = \frac{26.77}{4.22} = 6.35\]
5. Cycle time:
\[T_c = 3 + 4.22 + \frac{4}{6}\]
6. Cost per part:
\[C_c = 0.60(7.88) + \frac{4.25}{6}\]`,mis:"Rounding n_p up. Use the whole number below (6), since the tool can't finish a 7th part."},
{ch:12,lec:2,n:"7",q:"Same turning job. Find v, tool life, cycle time and cost for MINIMUM COST.",a:r`\(v_{min} \approx 42.8\) m/min
\(T_{min} \approx 74.2\) min
\(T_c \approx 8.08\) min/part
\(C_c \approx\) $5.13/part`,why:r`1. Tool life:
\[T &= \frac{0.87}{0.13}\cdot\frac{0.6(4) + 4.25}{0.6} \\ &= 74.17\text{ min}\]
2. Machining time: \(T_m = 4.82\) min
3. Parts per tool: \(n_p = 15.4\), use 15
4. Cycle time:
\[T_c = 3 + 4.82 + \frac{4}{15}\]
5. Cost per part:
\[C_c = 0.60(8.08) + \frac{4.25}{15}\]`},
{ch:12,lec:2,n:"8",q:"Comparing the two solutions for the turning job, why is v_min lower than v_max?",a:"Minimum cost also counts the tool cost per part (C_t/n_p). A lower speed gives a longer tool life and more parts per edge (15 vs 6), so tool cost per part drops from $0.71 to $0.28, while cycle time rises only slightly (8.08 vs 7.88 min).",why:"v_max ignores tool cost; it only minimizes time."},
{ch:12,lec:2,n:"9",q:"How does abrasive machining compare with conventional machining?",a:"Each hard abrasive grain acts as a single-point tool. Better surface finish, smaller depth of cut and lower RMR, higher specific energy, and higher surface temperatures (burn marks, cracks in brittle materials). Used as a finishing process after primary machining.",why:"Grinding is the most important abrasive process."},
{ch:12,lec:2,n:"10",q:"How is grinding different from peripheral milling?",a:"Many small cutting edges (grains), randomly oriented with an average negative rake angle, high cutting speeds, very small depth of cut, and a self-sharpening wheel.",why:"The negative rake gives a small shear plane angle, a large shear area and high cutting force, so grinding needs a lot of energy."},
{ch:12,lec:2,n:"11",q:"Give the grinding equations for wheel speed, RMR, chips per time and specific energy.",a:r`\[v &= \pi DN \\ RMR &= v_wwd \\ n_c &= vwC \\ U &= \frac{F_cv}{v_wwd}\]`,why:r`- \(v_w\) = work speed
- \(w\) = width
- \(d\) = depth
- \(C\) = cutting points per unit area of the wheel periphery`},
{ch:12,lec:2,n:"12",q:"Name the grinding types and the four surface grinding setups.",a:"Surface, cylindrical (external and internal), centerless, creep-feed, plus belt grinding. Surface grinding: horizontal or vertical spindle, each with a reciprocating or rotating worktable.",why:"Centerless grinding supports the work between a grinding wheel and a regulating wheel instead of between centers."},
{ch:12,lec:2,n:"13",q:"Name the abrasive processes related to grinding and a typical use of each.",a:"Honing (engine cylinder sleeves), lapping (optical lenses, metal bearing surfaces), superfinishing, and polishing and buffing (wheels or cloth with very fine abrasive).",why:"They are finishing processes with very fine abrasives and very small material removal."},
// ---------- Ch 12 Machining operations · Lecture 1 questions for interaction ----------
{ch:12,lec:3,n:"1",q:"Order milling, turning, grinding and drilling by increasing number of cutting edges on the tool.",a:"Turning < drilling < milling < grinding.",why:"Turning: single-point tool. Drilling: a twist drill with two cutting edges. Milling: a cutter with many teeth. Grinding: countless abrasive grains, each a cutting edge."},
{ch:12,lec:3,n:"2",q:"What is the difference between generating and forming operations?",a:"Generating: the part shape comes from the feed trajectory of the tool. Forming: the part shape comes from the shape of the tool, whose cutting edge is the reverse of the surface to be made.",why:"In forming the feed is directed straight into the part. In generating, the speed removes material and the feed path sets the shape."},
{ch:12,lec:3,n:"3",q:"Are these generating or forming: turning, contour turning, form turning, drilling?",a:"Turning: generating. Contour turning: generating. Form turning: forming. Drilling: forming.",why:"Contour turning follows a contoured feed path; form turning and drilling copy the tool's shape."},
{ch:12,lec:3,n:"4",q:"What feed trajectory (parallel, at an angle, or irregular) does the tool follow in (a) turning, (b) taper turning, (c) contour turning?",a:"(a) Parallel to the axis. (b) At an angle to the axis. (c) Irregular, following the contour.",why:"All three are generating operations, so the path makes the shape: cylinder, cone, contoured profile."},
{ch:12,lec:3,n:"5",q:"In (peripheral / face) milling, the cutter's axis of rotation is perpendicular to the surface being machined.",a:"Face milling.",why:"In peripheral (plain) milling the axis is parallel to the surface and only the teeth on the periphery cut. Face cutters have teeth on the end and the periphery."},
{ch:12,lec:3,n:"6",q:"What is machinability? Is MI < 1, = 1 or > 1 preferred?",a:"Machinability is the relative ease with which a material can be machined, measured as an index against B1112 steel (MI = 1.00). MI > 1 is preferred.",why:"MI > 1 means easier to machine than the standard (longer tool life, higher speed, lower force). Choose the material with the highest MI that still meets service requirements."},
{ch:12,lec:3,n:"7",q:"Tool life (increases / decreases) with increase in machining speed.",a:"Decreases.",why:r`Taylor equation:
\[vT^n = C\]
As \(v\) rises, \(T\) must fall.`},
{ch:12,lec:3,n:"8",q:"Should each of these be increased or decreased to improve surface finish: (a) nose radius NR, (b) feed, (c) cutting speed, (d) rake angle?",a:"(a) Increase. (b) Decrease. (c) Increase. (d) Increase.",why:r`\[R_i = \frac{f^2}{32NR}, \quad R_a = r_{ai}R_i\]
- Larger \(NR\) and smaller feed lower the roughness \(R_i\).
- Higher cutting speed and rake angle lower \(r_{ai}\) (less built-up edge).`},
// ---------- Ch 12 Machining operations · Lecture 2 questions for interaction ----------
{ch:12,lec:4,n:"1",q:"Tool cost per part (increases / decreases) with increase in machining time.",a:"Decreases.",why:"Longer machining time means a lower cutting speed, so tool life is longer and more parts are made per edge (n_p up). Tool cost per part C_t/n_p goes down. In the example: $0.71 at v_max vs $0.28 at v_min.",chk:"Interpreted as tool cost per part. Confirm the intended meaning."},
{ch:12,lec:4,n:"2",q:"How do you choose the cutting speed: for maximum production rate or minimum cost?",a:"It depends on the goal. Use v_max when output matters most (a bottleneck operation, urgent orders). Otherwise use v_min to minimize cost. Speeds between v_min and v_max are the efficient range.",why:"v_max > v_min because the cost criterion also counts tool cost, which favors longer tool life.",chk:"The slides only say speed can be chosen either way; the 'when' is from the textbook."},
{ch:12,lec:4,n:"3",q:"True or false: grinding gives a better surface finish than turning.",a:"True.",why:"Many tiny cutting edges and a very small depth of cut give a finer finish. That's why grinding is used as a finishing process."},
{ch:12,lec:4,n:"4",q:"Cutting force in grinding is (higher / lower) than in turning.",a:"Higher (per unit volume removed, i.e. higher specific energy).",why:"Grains have an average negative rake angle, so the shear plane angle is small, the shear area is large, and the force and energy are high."},
{ch:12,lec:4,n:"5",q:"Increasing the number of particles per unit area of the wheel surface will (increase / decrease) surface finish quality.",a:"Increase (better finish).",why:"More grains per area means smaller grains and more cutting points, so each chip is smaller. Finish improves as particle size decreases."},
{ch:12,lec:4,n:"6",q:"True or false: honing gives a better surface finish than surface grinding.",a:"True.",why:"Honing uses fine abrasive sticks at low speed with very little material removal, after grinding (e.g. engine cylinder bores).",chk:"Reasoned from the textbook roughness ranges; confirm the expected answer."},
// ---------- Ch 13 Joining · From the slides ----------
{ch:13,lec:1,n:"1",q:"Why are many products assembled from components instead of made in one piece?",a:"Geometry and size limits, functional needs, transportation, the need to disassemble for service and maintenance, and lower manufacturing cost.",why:"So many parts can't be made to near-net shape in one process."},
{ch:13,lec:1,n:"2",q:"Give examples of joining and of mechanical fastening, and one advantage of each.",a:"Joining (permanent): welding, brazing, soldering, adhesive bonding; lighter than fastened parts. Mechanical fastening (temporary): threaded fasteners, interference fits, rivets; needs less skilled labor and allows disassembly.",why:"The choice depends on whether the joint must ever come apart."},
{ch:13,lec:1,n:"3",q:"How do welding, brazing/soldering and adhesive bonding differ in how the parts are joined?",a:"Welding: the base metal parts are fused together. Brazing/soldering: the parts are joined with a different metal or alloy (filler) without melting the base metal. Adhesive bonding: joined with an adhesive.",why:"Only welding melts the base metal."},
{ch:13,lec:1,n:"4",q:"Compare the filler material and joining temperature for welding, brazing, soldering and adhesive bonding.",a:"Welding: filler similar to base metal; T > Tm of base metal. Brazing: a different metal with Tm > 450 °C; T below Tm of base but above Tm of filler. Soldering: a different metal with Tm < 450 °C; same temperature rule. Adhesive: organic non-metal; T below Tm/Tg of the parts but above that of the adhesive.",why:"450 °C is the dividing line between brazing and soldering."},
{ch:13,lec:1,n:"5",q:"Name typical brazing and soldering filler alloys and their melting ranges.",a:"Brazing (Tm 600–1120 °C): Al-Si, Cu, Cu-P, Ag alloys, Ag-Au, Ni alloys. Soldering (Tm 183–305 °C): Sn-Pb, Sn-Ag, Sn-Sb, Sn-Zn, Sn-Ag-Cu, Pb-Ag.",why:"Solders are mostly tin-based."},
{ch:13,lec:1,n:"6",q:"Rank welding, brazing, soldering and adhesive bonding by joint strength and service temperature. What limits the service temperature of each?",a:"Both increase from adhesive bonding → soldering → brazing → welding. Limit: welding < Tm of base metal; brazing and soldering < Tm of filler; adhesive < Tm or Tg of adhesive.",why:"Weaker joints (e.g. adhesive) may be reinforced with mechanical fasteners.",chk:"The slide also ranks ease of joining, size of structures and skill; the direction arrows don't survive in the text. Check the slide."},
{ch:13,lec:1,n:"7",q:"Give one application each of welding, brazing, soldering and adhesive bonding from the slides.",a:"Welding: frame of an NFL bus. Brazing: plumbing, cutting tools, metal-ceramic RF windows for microwaves. Soldering: electronics. Adhesive bonding: fuselage of the Airbus A380 / Boeing 787.",why:"Adhesive bonding suits dissimilar materials that can't take the heat or aren't compatible with metal fillers."},
{ch:13,lec:1,n:"8",q:"Distinguish fusion welding and solid state welding, with examples.",a:"Fusion: heat melts and fuses the parts, with or without filler (arc, resistance, oxyfuel, electron beam, laser beam). Solid state: below Tm, using pressure and heat, no filler, bonding by solid state diffusion (diffusion, friction, ultrasonic welding).",why:"Solid state welding avoids melting, so there is no HAZ."},
{ch:13,lec:1,n:"9",q:"What must a successful weld achieve, and what does it depend on?",a:"Joint strength equal to or better than the parts, no cracking, no change in properties, no distortion. It depends on the welding parameters (especially power density) and the material's hardenability.",why:"A material that can be welded this way has good weldability."},
{ch:13,lec:1,n:"10",q:"What does the phase diagram predict for steel, and what does the CCT curve add?",a:"The phase diagram predicts austenite → pearlite (ferrite + cementite) under slow, near-equilibrium cooling. The CCT curve shows the effect of cooling rate: below the CCR austenite → pearlite; above the CCR austenite → martensite.",why:"TTT = time-temperature-transformation; CCT = continuous cooling transformation."},
{ch:13,lec:1,n:"11",q:"Why does martensite in the HAZ cause cracking?",a:"Martensite expands as it forms. The surrounding metal constrains the expansion, which leaves residual stress in the HAZ and can crack it.",why:"This happens when the HAZ (heated above 727 °C to austenite) cools faster than the CCR."},
{ch:13,lec:1,n:"12",q:"Why do plain carbon steels weld better than high-carbon and alloy steels?",a:"Plain carbon steel has a very high CCR, so practical cooling rates are slower and give only pearlite (low hardenability, good weldability). High-carbon and alloy steels have a low CCR, so normal cooling exceeds it and forms martensite (high hardenability, poor weldability).",why:"Alloying shifts the nose of the TTT curve to longer times."},
{ch:13,lec:1,n:"13",q:"Rank the welding processes by power density.",a:"Oxyfuel (10 W/mm²) < arc (50) < resistance (1,000) < laser beam (9,000) < electron beam (10,000).",why:"Higher power density concentrates heat in a small area quickly, which limits the size of the HAZ."},
{ch:13,lec:1,n:"14",q:"Name the five basic joint types.",a:"Butt, corner, lap, tee and edge joints.",why:"They are used in all joining methods, not just welding."},
{ch:13,lec:1,n:"15",q:"Describe the welded joint types: fillet, groove, plug/slot, spot/seam and flange welds.",a:"Fillet: fills the edges of corner, lap and tee joints. Groove: plate edges are grooved for penetration (all joints except lap), for strength and thicker parts. Plug/slot: holes or slots in the top plate are filled and fused to the bottom plate. Spot/seam: between the contact surfaces of sheets, as spots or a continuous seam. Flange: along flanged edges.",why:"The weld type is chosen to suit the joint type and the thickness."},
{ch:13,lec:1,n:"16",q:"When are brazing and soldering chosen over welding?",a:"Poor weldability, dissimilar metals, heat could damage the parts, geometry doesn't allow welding (e.g. thin parts), high strength isn't needed, or many joints must be made at once.",why:"Unlike welding, the filler flows over and bonds the whole contact area."},
{ch:13,lec:1,n:"17",q:"What are the requirements for a good brazed or soldered joint?",a:"Optimal clearance (0.025–0.25 mm) so molten filler wicks in by capillary action and covers the contact area; clean surfaces free of oxides, oils and contaminants for wetting; and a large enough contact area to carry the load.",why:"Joint strength peaks at an optimum clearance: too tight and the filler can't flow in, too wide and the weaker filler layer gets thick."},
{ch:13,lec:1,n:"18",q:"Give the load capacity of a brazed butt joint and a lap joint. Why are lap joints stronger?",a:r`Butt joint (tension over the cross-section):
\[F = \sigma_{u,filler}\,wt\]
Lap joint (shear over the overlap):
\[F = \tau_{u,filler}\,wl\]
Lap joints have a larger bonded area, which grows with the overlap length \(l\).`,why:"Butt variants (scarf, stepped, larger cross-section) also increase the bonded area."},
{ch:13,lec:1,n:"19",q:"What are the advantages and the main disadvantage of soldering compared with brazing?",a:"Pros: low energy, many heating methods, good electrical and thermal conductivity, easy repair and rework. Con: low joint strength, so it must be reinforced mechanically (flat lock seams, crimped, hooked, twisted, bolted or riveted joints).",why:"That is why soldering dominates electronics."},
{ch:13,lec:1,n:"20",q:"Why are structural adhesives thermosets, and what process conditions matter in adhesive bonding?",a:"Wettability falls as viscosity rises. High-viscosity thermoplastics wet poorly; low-viscosity thermosets wet well. Apply enough pressure to help wetting without squeezing the adhesive out, and choose temperature and time for full cure.",why:"Adhesive bonds are often combined with mechanical fastening for extra strength."},
{ch:13,lec:1,n:"21",q:"What are the design principles for adhesive joints?",a:"Load the adhesive in tension and shear (where it is strongest); avoid peel and cleavage stresses (where it is weakest); maximize the contact area.",why:"Adhesive joints are generally weaker than welded, brazed or soldered joints, so design matters."},
{ch:13,lec:1,n:"22",q:"Derive the minimum overlap length for a lap joint.",a:r`\[l = \frac{\sigma_Ut}{\tau_U}\]`,why:r`1. Stress in the adherend:
\[\frac{F}{wt} = \sigma_U\]
2. Shear stress in the joint at the same load:
\[\frac{F}{wl} = \tau_U\]
3. Both give \(F\), so set them equal and solve for \(l\):
\[\sigma_Uwt &= \tau_Uwl \\ l &= \frac{\sigma_Ut}{\tau_U}\]
Use an overlap longer than this so the adherend fails first.`,mis:"Treating l as the design value. It's the minimum; the real overlap must be greater."},
{ch:13,lec:1,n:"23",q:"Low carbon steel plates (50 mm wide, 3 mm thick) need a butt joint that carries 20,000 N without yielding. Steel σ_y = 290 MPa, brazing alloy σ_y = 100 MPa. Weld or braze?",a:"Weld.",why:r`\[\sigma = \frac{20,000}{50(3)} = 133\text{ MPa}\]
- Brazing: 133 MPa is more than the alloy's 100 MPa, so a brazed butt joint would yield.
- Welding: a weld has about the base metal's strength, and 290 MPa is more than 133 MPa.`},
// ---------- Ch 13 Joining · Questions for interaction ----------
{ch:13,lec:2,n:"1",q:"(Joining / Mechanical fastening) gives a permanent joint.",a:"Joining.",why:"Welding, brazing, soldering and adhesive bonding are permanent. Fasteners (threaded fasteners, interference fits, rivets) are temporary and allow disassembly."},
{ch:13,lec:2,n:"2",q:"Order soldering, welding, adhesive bonding and brazing by increasing joining temperature.",a:"Adhesive bonding < soldering < brazing < welding.",why:"Solder fillers melt below 450 °C (183–305 °C), brazing fillers above 450 °C (600–1120 °C), and welding melts the base metal."},
{ch:13,lec:2,n:"3",q:"What is CCR?",a:"The critical cooling rate: the slowest cooling rate from austenite that misses the nose of the TTT/CCT curve and forms martensite.",why:"Cooling slower than the CCR gives pearlite (ferrite + cementite); faster gives martensite."},
{ch:13,lec:2,n:"4",q:"What is hardenability?",a:"The ability of a steel to form martensite from austenite when cooled from above 727 °C.",why:"High-carbon and alloy steels have high hardenability (low CCR); plain carbon steels have low hardenability (high CCR)."},
{ch:13,lec:2,n:"5",q:"Weldability is (directly / inversely) proportional to hardenability.",a:"Inversely.",why:"High hardenability means the HAZ forms martensite on cooling, which expands, builds residual stress and cracks."},
{ch:13,lec:2,n:"6",q:"What is the HAZ?",a:"The heat-affected zone: the region of the weldment next to the weld whose original microstructure changes during welding, without melting.",why:"In steel it is heated above 727 °C to austenite, then transforms to pearlite or martensite depending on whether it cools slower or faster than the CCR."},
{ch:13,lec:2,n:"7",q:"The HAZ will be (narrower / wider) in a weldment with high hardenability.",a:"Wider.",why:"With a low CCR, even the slower-cooling metal farther from the weld exceeds the CCR and forms martensite, so a bigger region is affected.",chk:"Reasoned from the slides. Confirm the expected answer."},
{ch:13,lec:2,n:"8",q:"What are the strategies to minimize the HAZ in weldments with high hardenability?",a:"Preheat the weldment to lower the temperature gradient so the HAZ cools slower than the CCR; use a localized, high power density heat source (laser or electron beam instead of arc); apply heat faster; or use solid state welding, which eliminates the HAZ.",why:"Small, fast heat input limits how much metal gets above 727 °C."},
{ch:13,lec:2,n:"9",q:"Brazing is used to join (similar / dissimilar) materials.",a:"Dissimilar (it can join similar ones too).",why:"The base metals don't melt, so metals with different melting points or poor weldability can be joined with a filler that wets both."},
{ch:13,lec:2,n:"10",q:"How do you keep the stress in a brazed, soldered or adhesive-bonded joint low?",a:"Maximize the bonded area: use lap joints (or scarf/stepped butt variants) with enough overlap length, so stress = F/A stays low. Load the joint in shear or tension, not peel or cleavage.",why:r`- Butt joint: \(\sigma = \frac{F}{wt}\), fixed by the plate section.
- Lap joint: \(\tau = \frac{F}{wl}\), which falls as the overlap \(l\) grows.`},
{ch:13,lec:2,n:"11",q:"What bond types are found in an adhesive-bonded joint?",a:"Chemical bonding (between the adhesive and the adherends, sometimes through a coupling agent) and mechanical interlocking (from roughened surfaces).",why:"Adhesives may or may not bond chemically, so surfaces are roughened to add mechanical interlocking."},
{ch:13,lec:2,n:"12",q:"What is wettability, and why is it important?",a:"The ability of a liquid (adhesive or molten filler) to spread over and cover a surface. It is a prerequisite for bonding.",why:"Without wetting, the adhesive or filler can't contact the whole surface or wick into the joint by capillary action."},
{ch:13,lec:2,n:"13",q:"What affects the wettability of a surface?",a:"Surface cleanliness (oxides, oils, contaminants), the viscosity of the liquid (wettability is inversely proportional to viscosity), and applied pressure.",why:"So surfaces are cleaned thoroughly, low-viscosity thermosets are used as structural adhesives, and moderate pressure is applied."},
{ch:13,lec:2,n:"14",q:"What is the goal of joint design: failure of the joint or failure of the adherend?",a:"Failure of the adherend. The joint must not fail before the parts do.",why:"The adherend stress must reach σ_U before the joint stress reaches τ_U, which needs an overlap l > σ_U t/τ_U."}
];
/* Custom lecture labels, keyed "chapter-lecture". */
const LBL={"9-1":"From the slides","9-2":"Interaction Qs","10-1":"L1 Rolling & forging","10-2":"L2 Extrusion, drawing & cutting","10-3":"L3 Bending & deep drawing","11-1":"From the slides","11-2":"Interaction Qs","12-1":"L1 slides: operations & surface finish","12-2":"L2 slides: economics & grinding","12-3":"L1 Interaction Qs","12-4":"L2 Interaction Qs","13-1":"From the slides","13-2":"Interaction Qs"};
return {CH,D,LBL};
})());
