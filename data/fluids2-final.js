/* Fluid Dynamics 2 · Final exam, Part 1 (practice final, closed-book questions)
   Registered as "fluids2/final" (must match the course and exam ids in data/courses.js). No chapters: n is the question number on the practice final.
   Some questions repeat topics from fluids2-midterm1.js on purpose. Page numbers are the ones printed on the handouts. */
FC.register("fluids2/final",(()=>{
/* Cards: {n, q, a, why, wrong (optional multiple-choice options), mis (optional common mistake), chk (optional: verify against notes)}.
   r`…` text can hold equations, lists and new lines; see "Text format" in HOW-TO-ADD.md. */
const r=String.raw;
const D=[
{n:"1",q:"Describe two methods for judging the incompressibility of a fluid flow.",
a:r`1. Density: check that [[\(\rho\) is constant]].
2. Velocity: check that the [[divergence]] of the velocity field is zero.
[[\[\nabla\cdot\mathbf{V} = 0\]]]`,
why:r`Both come from the continuity equation:
\[\frac{\partial\rho}{\partial t} + \nabla\cdot(\rho\mathbf{V}) = 0\]
If \(\rho\) is constant, its derivative is zero and \(\rho\) divides out. In components, what's left is:
\[\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0\]
To use method 2, put the given velocities into this and see if the sum is zero.
Ref: Ch 2 p. 13`},
{n:"2",q:"How is the material derivative defined? Explain its physical meaning.",
a:r`It is the rate of change you would measure while [[moving along with a fluid particle]].
\[\frac{D(\;)}{Dt} = \frac{\partial(\;)}{\partial t} + \mathbf{V}\cdot\nabla(\;)\]`,
wrong:["staying at a fixed point","averaging over the whole flow field","following the pressure gradient"],
why:r`A particle's properties can change for two reasons:
- Transient term \(\frac{\partial(\;)}{\partial t}\): the flow at that fixed point is changing with time.
- Convective term \(\mathbf{V}\cdot\nabla(\;)\): the particle moves to a place where the value is different.
Applied to velocity, it gives the particle's total acceleration:
\[\frac{D\mathbf{V}}{Dt} = \frac{\partial\mathbf{V}}{\partial t} + \mathbf{V}\cdot\nabla\mathbf{V}\]
Ref: Ch 2 p. 10`},
{n:"3",q:"How do you judge if a flow is irrotational?",
a:r`Check that the angular velocity is zero everywhere, meaning fluid particles don't spin.
[[\[\boldsymbol{\omega} = \frac{1}{2}\nabla\times\mathbf{V} = 0\]]]`,
wrong:[r`\[\nabla\cdot\mathbf{V} = 0\]`,r`\[\frac{\partial\mathbf{V}}{\partial t} = 0\]`,r`\[\mathbf{V}\cdot\nabla\mathbf{V} = 0\]`],
why:r`For a 2-D flow in x and y, you only need to check one component:
\[\omega_z = \frac{1}{2}\left(\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}\right) = 0\]
Checking the vorticity is the same test, because \(\boldsymbol{\zeta} = \nabla\times\mathbf{V} = 2\boldsymbol{\omega}\).
If the flow is irrotational:
- The circulation around any closed curve is zero.
- The stream function satisfies Laplace's equation, \(\nabla^2\psi = 0\).
Ref: Ch 2 pp. 10–12, 19`},
{n:"4",q:"What is the definition of a Newtonian fluid?",
a:r`A fluid whose shear stress is directly proportional to its shear rate.
[[\[\tau_{yx} = \mu\frac{du}{dy}\]]]`,
wrong:[r`\[\tau_{yx} = \mu\frac{d^2u}{dy^2}\]`,r`\[\tau_{yx} = \mu\left(\frac{du}{dy}\right)^2\]`,r`\[\tau_{yx} = \frac{1}{\mu}\frac{du}{dy}\]`],
why:r`- \(\tau_{yx}\) is the shear stress.
- \(\frac{du}{dy}\) is the shear rate: how quickly velocity changes with height.
- \(\mu\) is the dynamic viscosity, the constant that links them.
Stokes' hypothesis is the 3-D version of this relation.
Ref: Ch 2 p. 14`},
{n:"5",q:"What are the types of motion of an elemental fluid control volume?",
a:r`1. [[Translation]]
2. [[Rotation]]
3. [[Angular deformation]]
4. [[Linear deformation]]`,
why:r`Picture a small square of fluid:
- Translation: it moves to a new place (convection).
- Rotation: it turns as one piece.
- Angular deformation: the angles between its sides change, so the square skews.
- Linear deformation: it stretches or contracts.
Ref: Ch 2 p. 9`},
{n:"6",q:"What drives a Poiseuille flow, and what drives a Couette flow?",
a:r`The difference is what drives the flow:
- Poiseuille: a constant [[pressure gradient]] in a closed channel.
- Couette: viscous shear from a [[moving plate]].`,
wrong:["moving plate, pressure gradient","body force, moving plate","pressure gradient, free surface"],
why:r`- Poiseuille example: flow in a pipe. Higher pressure at one end pushes the fluid through.
- Couette example: fluid between two plates. One plate is fixed and the other moves at constant speed \(U\), dragging the fluid along.
Ref: Ch 2 p. 29`},
{n:"7",q:"How do you judge if a flow has a conservative or non-conservative velocity field?",
a:r`Check the [[curl]] of the velocity. If it is zero (irrotational flow), the field is conservative.
[[\[\nabla\times\mathbf{V} = 0\]]]
Conservative means \(\int\mathbf{V}\cdot d\mathbf{r}\) between two points is [[the same along every path]].`,
why:r`1. Take two paths, \(C_1\) and \(C_2\), between the same two points. Together they form a closed loop.
2. By Stokes' theorem, zero curl makes the circulation around that loop zero:
\[\Gamma &= \oint\mathbf{V}\cdot d\mathbf{r} \\ &= \iint(\nabla\times\mathbf{V})\cdot d\mathbf{A} = 0\]
3. So the two paths must give the same result:
\[\int_{C_1}\mathbf{V}\cdot d\mathbf{r} = \int_{C_2}\mathbf{V}\cdot d\mathbf{r}\]
In a rotational flow the result generally depends on the path, so the field is non-conservative.
Ref: Ch 2 pp. 11–12`},
{n:"8",q:"What are the types of functions used to describe a flow field? Give examples of each.",
a:r`- [[Scalar]]: pressure \(p\), temperature \(T\)
- [[Vector]]: velocity \(\mathbf{V}\), pressure gradient \(\nabla p\)
- [[Second-order tensor]]: stress \(\boldsymbol{\tau}\), velocity gradient \(\nabla\mathbf{V}\)`,
why:r`They differ in how many numbers you need at each point:
- Scalar: 1
- Vector: 3
- Second-order tensor: 9 (a \(3 \times 3\) table)
All of them can vary with time \(t\) and position \(\mathbf{r}\).
Ref: Ch 1 §2`,mis:"Leaving out tensors. Ch 1 lists all three types."},
{n:"9",q:"The Reynolds number is the ratio of which forces to which?",
a:r`The ratio of [[inertial]] forces to [[viscous]] forces in a flow.
\[Re = \frac{\rho UL}{\mu} = \frac{UL}{\nu}\]`,
wrong:["viscous, inertial","inertial, gravitational","pressure, viscous"],
why:r`Here \(U\) is the characteristic velocity and \(L\) is the characteristic length. The ratio comes from:
\[Re = \frac{\text{inertial}}{\text{viscous}} = \frac{\rho U^2}{\mu U/L}\]
- High \(Re\): inertial forces win. They destabilize the flow and promote turbulence.
- Low \(Re\): viscous forces win. They keep the flow stable and laminar.
Flow becomes turbulent at about:
- Pipe: \(Re_D \approx 2300\)
- Flat plate: \(Re_x \approx 5\times10^5\) to \(3\times10^6\)
Ref: Ch 3 pp. 37, 55`},
{n:"10",q:"How can the volumetric flow rate be determined from streamlines?",
a:r`[[Subtract the stream-function values]] of the two streamlines. This gives the flow rate between them, per unit depth.
[[\[Q = \psi_2 - \psi_1\]]]`,
why:r`Add up the velocity between the two streamlines, using \(u = \frac{\partial\psi}{\partial y}\):
\[Q &= \int_{y_1}^{y_2}u\,dy \\ &= \int_{y_1}^{y_2}\frac{\partial\psi}{\partial y}\,dy \\ &= \psi_2 - \psi_1\]
Streamlines close together mean high velocity. Streamlines far apart mean low velocity.
Ref: Ch 2 pp. 18–19`},
{n:"11",q:"What are the three types of driving forces for flow motion?",
a:r`1. [[Pressure gradient, \(-\nabla p\)]]
2. [[Shear stress, \(\nabla\cdot\boldsymbol{\tau}\)]]
3. [[Body force, \(\rho\mathbf{f}\)]]`,
why:r`They are the three terms on the right side of the momentum equation:
\[\rho\frac{D\mathbf{V}}{Dt} = -\nabla p + \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]
An example of each:
- Pressure gradient: Poiseuille flow in a pipe.
- Shear stress: Couette flow, dragged by a moving plate.
- Body force: water flowing over a dam, pulled by gravity.
Ref: Ch 2 pp. 14, 29`},
{n:"12",q:"What can be said about the stream function along a streamline?",
a:r`It is [[constant]].
[[\[d\psi = 0\]]]`,
why:r`1. Write the change in \(\psi\), using \(u = \frac{\partial\psi}{\partial y}\) and \(v = -\frac{\partial\psi}{\partial x}\):
\[d\psi &= \frac{\partial\psi}{\partial x}dx + \frac{\partial\psi}{\partial y}dy \\ &= -v\,dx + u\,dy\]
2. A streamline follows the velocity direction, so its slope is:
\[\frac{dy}{dx} = \frac{v}{u}\]
3. That means \(u\,dy = v\,dx\). The two terms cancel, so \(d\psi = 0\).
Because velocity is along the streamline, no flow crosses it.
Ref: Ch 2 p. 18`},
{n:"13",q:"State the free-surface boundary conditions.",
a:r`At the free surface, \(y = h\):
1. [[Shear stress]] is zero, so [[\(\frac{\partial u}{\partial y} = 0\)]].
2. Pressure equals the [[ambient pressure]], \(p = p_0\).`,
why:r`The zero-shear condition sets a derivative, so it is a Neumann condition.
Compare this with no-slip at a wall. That sets the velocity itself, so it is a Dirichlet condition.
Ref: Ch 2 p. 31`},
{n:"14",q:"What is Reynolds averaging? Name one method and explain how it is used.",
a:r`A statistical way to handle turbulence. It splits each quantity into a [[mean]] plus a [[fluctuation]]:
\[u = \bar{u} + u'\]
One method is [[time-averaging]], which finds the mean over a long time \(T\):
\[\bar{u} = \lim_{T\to\infty}\frac{1}{T}\int_0^T u\,dt\]`,
why:r`How it is used:
1. Replace each quantity in the continuity and Navier-Stokes equations with mean + fluctuation.
2. Time-average the equations. A fluctuation on its own averages to zero:
\[\overline{u'} = 0\]
3. The result is the RANS equations, which describe the mean flow.
Products of fluctuations don't average to zero. They remain as extra terms called Reynolds (turbulent) stresses, such as \(-\rho\overline{u'v'}\).
Ref: Ch 3 pp. 37–39`},
{n:"15",q:r`Eddy viscosity \(\mu_t\) links which stress to which velocity gradients?`,
a:r`Eddy viscosity \(\mu_t\) is the coefficient that links [[turbulent (Reynolds) stress]] to the [[mean velocity gradients]]. This is Boussinesq's assumption:
\[-\rho\overline{u'v'} = \mu_t\left(\frac{\partial\bar{v}}{\partial x} + \frac{\partial\bar{u}}{\partial y}\right)\]`,
wrong:["viscous stress, mean velocity gradients","turbulent (Reynolds) stress, pressure gradient","wall pressure, velocity fluctuations"],
why:r`It does for turbulent stress what \(\mu\) does for viscous stress. The difference is where each comes from:
- \(\mu\) is a property of the fluid, caused by its molecules.
- \(\mu_t\) is caused by turbulent eddies, so it changes from place to place. In laminar flow, \(\mu_t = 0\).
Prandtl's mixing-length model is one way to find it:
\[\mu_t = \rho l^2\left|\frac{d\bar{u}}{dy}\right|, \quad l = \kappa y\]
Ref: Ch 3 pp. 41–42, 60–61`,mis:r`Calling it a fluid property. \(\mu\) belongs to the fluid; \(\mu_t\) depends on the flow.`},
{n:"16",q:"What are Prandtl's boundary-layer (BL) assumptions, starting with the flow inside and outside the BL?",
a:r`1. The flow is [[viscous]] inside the BL and [[inviscid]] outside it.
2. Inside the BL, flow along the wall dominates, and changes across the BL dominate changes along it:
\[u &\gg v \\ \frac{\partial u}{\partial y} &\gg \frac{\partial u}{\partial x} \\ \frac{\partial v}{\partial y} &\gg \frac{\partial v}{\partial x}\]`,
wrong:["inviscid, viscous","turbulent, laminar","laminar, turbulent"],
why:r`The BL is very thin, so velocity changes much faster across it than along it. This lets us simplify the equations:
- x-momentum: the term \(\mu\frac{\partial^2u}{\partial x^2}\) is dropped.
- y-momentum: it reduces to \(\frac{\partial p}{\partial y} = 0\).
Ref: Ch 3 pp. 43–44`},
{n:"17",q:"What is the equation for total shear stress in a turbulent boundary layer, and what does each component represent?",
a:r`Total shear stress = viscous part + turbulent part:
[[\[\tau_{tot} &= \tau_{vis} + \tau_{turb} \\ &= \mu\frac{\partial\bar{u}}{\partial y} - \rho\overline{u'v'}\]]]`,
wrong:[r`\[\tau_{tot} &= \tau_{vis} + \tau_{turb} \\ &= \mu\frac{\partial\bar{u}}{\partial y} + \rho\overline{u'v'}\]`,r`\[\tau_{tot} &= \tau_{vis} + \tau_{turb} \\ &= \mu_t\frac{\partial\bar{u}}{\partial y} - \rho\bar{u}\bar{v}\]`,r`\[\tau_{tot} &= \tau_{vis} + \tau_{turb} \\ &= \mu\frac{\partial\bar{u}}{\partial x} - \rho\overline{u'v'}\]`],
why:r`- Viscous stress \(\mu\frac{\partial\bar{u}}{\partial y}\) comes from the fluid's own (molecular) viscosity.
- Turbulent (Reynolds) stress \(-\rho\overline{u'v'}\) comes from eddies mixing the fluid. It appears when the convection term is Reynolds-averaged.
The turbulent part can be modelled with the eddy viscosity \(\mu_t\):
\[-\rho\overline{u'v'} = \mu_t\frac{\partial\bar{u}}{\partial y}\]
The two parts then combine into one:
\[\tau_{tot} = (\mu + \mu_t)\frac{\partial\bar{u}}{\partial y}\]
Ref: Ch 3 pp. 39, 60`},
{n:"18",q:"What can be said about pressure in the vertical direction in a boundary layer?",
a:r`It [[doesn't change]] across the boundary layer.
[[\[\frac{\partial p}{\partial y} = 0\]]]
So pressure depends only on [[\(x\)]].`,
why:r`In the y-momentum equation, every term with \(v\) is tiny because \(v\) is tiny. Only the pressure term is left, so it must be zero.
Pressure can still change along the wall. The free stream sets that change:
\[-\frac{dp}{dx} = \rho U\frac{dU}{dx}\]
Ref: Ch 3 p. 44`},
{n:"19",q:"Can Bernoulli's equation be used within a boundary layer? Explain why.",
a:"No. The flow inside the boundary layer is [[viscous]]. [[Shear stresses]] there cause [[head losses]], and Bernoulli's equation assumes there are none.",
why:r`You can use Bernoulli along a streamline at the edge of the BL or outside it, where the flow is treated as inviscid:
\[p + \frac{1}{2}\rho U^2 = \text{constant}\]
Differentiating this along \(x\) gives:
\[-\frac{dp}{dx} = \rho U\frac{dU}{dx}\]
Pressure doesn't change across the BL, so this is also the pressure gradient inside it.
Ref: Ch 3 pp. 44–45`},
{n:"20",q:r`What is displacement thickness? Derive its equation. (Hint: \(\delta^* = h' - h\))`,
a:r`The distance the boundary layer pushes the outer streamline away from the wall, so that mass is conserved.
[[\[\delta^* = \int_0^\delta\left(1 - \frac{u}{U}\right)dy\]]]`,
wrong:[r`\[\delta^* = \int_0^\delta\frac{u}{U}\left(1 - \frac{u}{U}\right)dy\]`,r`\[\delta^* = \int_0^\delta\frac{u}{U}\,dy\]`,r`\[\delta^* = \int_0^\delta\left(\frac{u}{U} - 1\right)dy\]`],
why:r`The same mass flows under the streamline at the inlet (height \(h\)) and at the outlet (height \(h'\)).
1. Set inlet mass flow equal to outlet mass flow. At the outlet, the flow is slow inside the BL and at full speed \(U\) above it:
\[\rho Uh = \int_0^\delta\rho u\,dy + \rho U(h' - \delta)\]
2. Move the \(h\) terms to one side:
\[\rho U(h' - h) = \rho U\delta - \int_0^\delta\rho u\,dy\]
3. Write \(\rho U\delta\) as \(\int_0^\delta\rho U\,dy\) and combine the integrals:
\[\rho U(h' - h) = \int_0^\delta\rho(U - u)\,dy\]
4. Replace \(h' - h\) with \(\delta^*\), then divide by \(\rho U\):
\[\delta^* = \int_0^\delta\left(1 - \frac{u}{U}\right)dy\]
Ref: Ch 3 pp. 45–46`},
{n:"21",q:"What is momentum thickness? Derive its equation.",
a:r`The thickness of a layer of free-stream flow (speed \(U\)) that carries the same momentum as the boundary layer loses.
[[\[\theta = \int_0^\delta\frac{u}{U}\left(1 - \frac{u}{U}\right)dy\]]]`,
wrong:[r`\[\theta = \int_0^\delta\left(1 - \frac{u}{U}\right)dy\]`,r`\[\theta = \int_0^\delta\left(1 - \frac{u}{U}\right)^2dy\]`,r`\[\theta = \int_0^\delta\left(\frac{u}{U}\right)^2dy\]`],
why:r`Draw a control volume ABCD: inlet AB, top BC, outlet CD, and the wall DA.
1. Write the x-momentum flow through each side. Nothing crosses the wall.
\[M_{AB} &= \int_0^\infty\rho U^2\,dy \\ M_{BC} &= U\int_0^\infty\rho(U - u)\,dy \\ M_{CD} &= \int_0^\infty\rho u^2\,dy\]
2. Momentum lost \(M_L\) = what enters minus what leaves:
\[M_L = M_{AB} - M_{BC} - M_{CD}\]
3. Put these under one integral. Inside it, the \(U^2\) terms cancel:
\[U^2 - U(U - u) - u^2 = u(U - u)\]
So the loss is:
\[M_L = \rho\int_0^\infty u(U - u)\,dy\]
4. Define \(\theta\) so that \(\rho U^2\theta\) equals the loss \(M_L\):
\[\rho U^2\theta = \rho\int_0^\infty u(U - u)\,dy\]
5. Divide by \(\rho U^2\). Above \(\delta\), \(u = U\) and the integrand is zero, so the integral can stop at \(\delta\):
\[\theta = \int_0^\delta\frac{u}{U}\left(1 - \frac{u}{U}\right)dy\]
Ref: Ch 3 pp. 46–47`,mis:r`Leaving out the momentum that leaves through the top, \(M_{BC}\).`,
chk:r`The practice final's hint, \(\rho U^2\theta = \rho u(U - u)(h' - h)\), doesn't match the handout, which has \(\rho U^2\theta = \rho\int u(U - u)\,dy\) (Ch 3 Eq. 35). This card follows the handout.`},
{n:"22",q:"What is the shape factor? Give an equation for it.",
a:r`The ratio of [[displacement thickness]] to [[momentum thickness]].
[[\[H = \frac{\delta^*}{\theta}\]]]`,
why:r`Values from the handout:
- Laminar (quadratic profile): \(H = 2.5\)
- Turbulent (1/7-power profile): \(H = \frac{9}{7} \approx 1.29\)
It appears in the momentum integral equation, so it affects whether a BL separates when pressure rises along the flow (an adverse pressure gradient):
\[\frac{C_f}{2} = \frac{d\theta}{dx} + (2 + H)\frac{\theta}{U}\frac{dU}{dx}\]
Ref: Ch 3 pp. 50, 55, 57, 65`},
{n:"23",q:"In terms of flow, what is the difference between the outside and inside of a boundary layer?",
a:r`- Inside: [[viscous]] flow. It is slow near the wall, velocity changes quickly with height, and there are [[head losses]].
- Outside: [[inertial]] forces dominate. Velocity barely changes with height, so the flow is treated as [[inviscid]] with no head loss.`,
why:r`- Inside, velocity depends on both directions, \(u = u(x, y)\). It rises from 0 at the wall to \(U\) at the edge.
- Outside, velocity depends only on distance along the wall, \(U = U(x)\). With no pressure gradient, it stays at \(U_\infty\).
Ref: Ch 3 pp. 42, 45`},
{n:"24",q:"What type of force is dominant within the boundary layer?",
a:r`[[Viscous force]], which acts as shear stress:
[[\[\tau_{yx} = \mu\frac{du}{dy}\]]]`,
why:r`Near the wall:
- The speed is very low, so the inertial force (proportional to \(\rho U^2\)) is small.
- Velocity changes quickly with height, so \(\frac{du}{dy}\) and the shear stress are large.
In a turbulent BL, this is true in the viscous sublayer next to the wall. Farther out, turbulent shear stress takes over.
Ref: Ch 3 pp. 42, 58`},
{n:"25",q:"What causes the no-slip boundary condition?",a:"The [[viscosity]] of the fluid.",
wrong:["density","compressibility","pressure"],
why:r`Viscous effects dominate near a wall. They cause two things:
1. The no-slip condition at the surface.
2. A thin boundary layer next to it.
With no viscosity (\(\mu = 0\), inviscid flow), the fluid could slip along the wall.
Ref: Ch 3 p. 42`},
{n:"26",q:"Why is there no velocity at a fixed surface boundary?",
a:"Because of the [[no-slip condition]]. Viscosity makes the fluid touching a wall move at [[the wall's velocity]], and a fixed wall has zero velocity.",
why:r`At the wall, \(y = 0\):
\[u = 0, \quad v = 0\]
These set the velocity itself, so they are Dirichlet conditions.
If the wall moved at speed \(U\), the fluid touching it would also move at \(U\), as in Couette flow.
Ref: Ch 3 p. 42, Ch 2 p. 31`},
{n:"27",q:"When a viscous fluid flow passes a fully immersed solid body, what does the body experience?",
a:r`A net force with two components:
- [[Drag \(F_D\)]], parallel to the flow
- [[Lift \(F_L\)]], perpendicular to the flow`,
why:r`In a viscous flow, drag is often a mix of friction drag and pressure drag:
\[F_D = F_{D,vis} + F_{D,pres}\]
Ref: Ch 4 p. 82`},
{n:"28",q:"Which way do drag and lift act relative to the flow? Give their equations.",
a:r`Drag acts [[parallel]] to the flow:
\[F_D = C_D\cdot\frac{1}{2}\rho U^2A\]
Lift acts [[perpendicular]] to the flow:
\[F_L = C_L\cdot\frac{1}{2}\rho U^2A_p\]`,
wrong:["perpendicular, parallel","opposite, parallel"],
why:r`\(C_D\) and \(C_L\) are the drag and lift coefficients, and \(U\) is the free-stream velocity.
The two equations use different areas:
- \(A\) for friction drag (flat plate, ship): usually the wetted area.
- \(A\) for bluff bodies (cylinder, car): usually the frontal area.
- \(A_p\) for lift: the planform area, which is the wing's largest projected area, seen from above.
Ref: Ch 4 pp. 82, 88`},
{n:"29",q:"What is the difference between friction drag and pressure drag?",
a:r`- Friction (viscous) drag comes from [[shear stress along the surface]].
- Pressure (form) drag comes from the [[pressure difference between the front and rear]].`,
why:r`Friction drag adds up the wall shear stress over the surface:
\[F_{D,vis} = \int\tau_w\,dA\]
Pressure drag adds up the pressure, keeping only the part in the flow direction:
\[F_{D,pres} = \int p\,dA\]
Which one a body has:
- Flat plate parallel to the flow: friction only.
- Flat plate perpendicular to the flow: pressure only.
- Sphere or cylinder: both.
Pressure drag grows when the flow separates and leaves a larger wake.
Ref: Ch 4 pp. 82–86`}
];
return {D};
})());
