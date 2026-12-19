/* Fluid Dynamics 2 · Midterm 1, Part 1
   Cards from the Ch 1 and Ch 2 handouts. No chapters: n is the card number, not a question-sheet number.
   Registered as "fluids2/midterm1" (must match the course and exam ids in data/courses.js). */
FC.register("fluids2/midterm1",(()=>{
/* Cards: {n, q, a, why, wrong (optional multiple-choice options), mis (optional common mistake), chk (optional: verify against notes)}.
   r`…` text can hold equations, lists and new lines; see "Text format" and "Card style" in HOW-TO-ADD.md. */
const r=String.raw;
const D=[
// ---------- Incompressibility and the material derivative ----------
{n:"1",q:"What condition on density shows that a flow is incompressible?",a:r`The density \(\rho\) is [[constant]] for each fluid particle:
[[\[\frac{D\rho}{Dt} = 0\]]]`,why:r`Every time and space derivative of \(\rho\) is zero. 'Constant mass flow rate' is not the test: it is a steady-flow statement and also holds for compressible flow.`},
{n:"2",q:"What condition on the velocity field shows that a flow is incompressible?",a:r`The velocity field has zero [[divergence]]:
[[\[\nabla\cdot\mathbf{V} = 0\]]]
In components:
[[\[\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0\]]]`,why:"No net volume flows out of any infinitesimal control volume, so there are no sources or sinks. On an exam, write it out in components too."},
{n:"3",q:"Define the material derivative.",a:r`\[\frac{D(\;)}{Dt} = \blank{\frac{\partial(\;)}{\partial t}} + \blank{\mathbf{V}\cdot\nabla(\;)}\]`,
wrong:[r`\[\frac{D(\;)}{Dt} = \frac{\partial(\;)}{\partial t} - \mathbf{V}\cdot\nabla(\;)\]`,r`\[\frac{D(\;)}{Dt} = \frac{\partial(\;)}{\partial t} + \nabla^2(\;)\]`,r`\[\frac{D(\;)}{Dt} = \frac{\partial(\;)}{\partial t} + \mathbf{V}\times\nabla(\;)\]`],why:"It is the rate of change of a quantity following a fluid particle: the transient rate plus the convective rate."},
{n:"4",q:r`What does the transient term \(\frac{\partial(\;)}{\partial t}\) represent?`,a:"The change with [[time]] at a [[fixed point]].",
wrong:["position, fixed time","time, moving particle","position, moving particle"],why:"It is zero for steady flow. Picture a fixed thermometer whose reading drifts over time."},
{n:"5",q:r`What does the convective term \(\mathbf{V}\cdot\nabla(\;)\) represent?`,a:"The change because [[the particle moves]] to where [[the field differs]].",why:r`It needs both \(\mathbf{V} \ne 0\) and \(\nabla(\;) \ne 0\). For velocity, \(\mathbf{V}\cdot\nabla\mathbf{V}\) is the convective acceleration.`},
{n:"6",q:"Can a steady flow have nonzero acceleration?",a:r`Yes, through [[convective acceleration]].`,
wrong:["transient acceleration","gravitational acceleration","Coriolis acceleration"],why:r`Convective acceleration is \(\mathbf{V}\cdot\nabla\mathbf{V}\). Steady means \(\frac{\partial\mathbf{V}}{\partial t} = 0\), but particles still speed up through a converging nozzle.`},
// ---------- Scalars, vectors, tensors and vector operators ----------
{n:"7",q:"How many components do a scalar, a vector and a second-order tensor have?",a:"A scalar has [[1]], a vector [[3]], and a second-order tensor [[9]].",
wrong:["1, 2, 3","1, 3, 6","0, 1, 2"],why:r`A scalar is order 0, a vector order 1, and a second-order tensor a \(3 \times 3\) array. All are functions of \(t\) and \(\mathbf{r}\).`},
{n:"8",q:"Give one example each of a scalar, vector and tensor field.",a:r`- Scalar: \(p\) or \(T\)
- Vector: \(\mathbf{V}\) or \(\nabla p\)
- Tensor: stress \(\boldsymbol{\tau}\) or \(\nabla\mathbf{V}\)`,why:"A vector is a first-order tensor, and a scalar is a zeroth-order tensor."},
{n:"9",q:"How does taking the gradient change the order of a tensor?",a:"It [[increases]] the order by [[1]].",
wrong:["decreases, 1","increases, 2","decreases, 2"],why:r`- Scalar → vector (\(\nabla p\))
- Vector → tensor (\(\nabla\mathbf{V}\))`},
{n:"10",q:"How does taking the divergence change the order of a tensor?",a:"It [[decreases]] the order by [[1]].",
wrong:["increases, 1","decreases, 2","increases, 2"],why:r`- Vector → scalar (\(\nabla\cdot\mathbf{V}\))
- Tensor → vector (\(\nabla\cdot\boldsymbol{\tau}\))`},
{n:"11",q:"What is the gradient of a vector?",a:r`A tensor: the velocity gradient tensor \(\nabla\mathbf{V}\).`,
wrong:[r`A scalar: the divergence \(\nabla\cdot\mathbf{V}\).`,r`A vector: the vorticity \(\nabla\times\mathbf{V}\).`,r`A scalar: the magnitude \(|\mathbf{V}|\).`],why:r`It has 9 components, \(\frac{\partial V_j}{\partial x_i}\).
Ref: Ch 1 Eq. 5`},
{n:"12",q:"What is the divergence of a tensor, and where does it appear?",a:r`It is [[a vector]], \(\nabla\cdot\boldsymbol{\tau}\), and it appears in the [[momentum equation]].`,
wrong:["a scalar, continuity equation","a tensor, momentum equation","a scalar, energy equation"],why:r`\[\rho\frac{D\mathbf{V}}{Dt} = \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]
It is the net surface force per unit volume.`},
{n:"13",q:"State the divergence (Gauss's) theorem.",a:r`\[\iiint\nabla\cdot\mathbf{A}\,dV = \blank{\oiint\mathbf{A}\cdot d\mathbf{S}}\]`,
wrong:[r`\[\iiint\nabla\cdot\mathbf{A}\,dV = \oint\mathbf{A}\cdot d\mathbf{r}\]`,r`\[\iiint\nabla\times\mathbf{A}\,dV = \oiint\mathbf{A}\cdot d\mathbf{S}\]`,r`\[\iiint\nabla\cdot\mathbf{A}\,dV = \iint(\nabla\times\mathbf{A})\cdot d\mathbf{S}\]`],why:"It relates the volume integral of the divergence to the flux through the closed surface around the volume (3-D ↔ 2-D)."},
{n:"14",q:r`What is the physical meaning of the divergence of \(\mathbf{A}\) at a point P?`,a:r`The [[net flux]] of \(\mathbf{A}\) [[out of]] an infinitesimal control volume around P, per unit [[volume]].`,why:r`\[\text{div }\mathbf{A} = \lim_{V\to 0}\frac{1}{V}\oiint\mathbf{A}\cdot\hat{n}\,dS\]`},
{n:"15",q:r`What is \(\nabla\cdot(\nabla\times\mathbf{a})\)?`,a:r`It is always \(0\).`,
wrong:[r`It is always \(1\).`,r`It equals \(\nabla^2\mathbf{a}\).`,r`It equals \(\nabla(\nabla\cdot\mathbf{a})\).`],why:"The divergence of a curl is always zero, because the mixed second derivatives cancel in pairs."},
{n:"16",q:r`What is \(\nabla\times(\nabla\phi)\)?`,a:r`It is always the zero vector, \(\mathbf{0}\).`,
wrong:[r`It equals \(\nabla^2\phi\).`,r`It equals \(\nabla\phi\).`,r`It equals \(2\nabla\phi\).`],why:"The curl of a gradient is always zero, so a gradient field is always irrotational."},
{n:"17",q:"What is Laplace's equation, and what is a solution called?",a:r`[[\[\nabla^2\phi = 0\]]]
A solution is called a [[harmonic function]].`,why:r`In fluids, the stream function of an irrotational 2-D flow satisfies it: \(\nabla^2\psi = 0\).`},
{n:"18",q:"What is Poisson's equation? Give an example.",a:r`\[\nabla^2\phi = \blank{f(x, y, z) \ne 0}\]`,
wrong:[r`\[\nabla^2\phi = 0\]`,r`\[\nabla\phi = f(x, y, z) \ne 0\]`,r`\[\nabla^2\phi = \frac{\partial\phi}{\partial t}\]`],why:r`- Steady conduction with a source: \(\alpha\nabla^2T + S = 0\)
- Rotating 2-D flow: \(\nabla^2\psi = -2\omega_z\)
Laplace's equation is the case \(f \equiv 0\).`},
// ---------- Kinematics: motion, rotation and circulation ----------
{n:"19",q:"Name the four basic motions of a fluid element.",a:"[[Translation]], [[rotation]], [[angular deformation]] and [[linear deformation]].",why:r`- Translation: the element moves.
- Rotation: it turns as one piece.
- Angular deformation: the angle between its sides changes.
- Linear deformation: it stretches or shrinks along its sides.`},
{n:"20",q:"Which two basic motions involve angular motion?",a:"[[Rotation]] and [[angular deformation]].",
wrong:["Rotation, translation","Translation, linear deformation","Linear deformation, angular deformation"],why:r`Both come from the cross derivatives of the velocity:
\[\omega_z &= \frac{1}{2}\left(\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}\right) \\ S_z &= \frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}\]`},
{n:"21",q:r`How is the angular velocity \(\boldsymbol{\omega}\) related to the curl of the velocity?`,a:r`\[\boldsymbol{\omega} = \blank{\frac{1}{2}\nabla\times\mathbf{V}}\]`,
wrong:[r`\[\boldsymbol{\omega} = \nabla\times\mathbf{V}\]`,r`\[\boldsymbol{\omega} = 2\nabla\times\mathbf{V}\]`,r`\[\boldsymbol{\omega} = \frac{1}{2}\nabla\cdot\mathbf{V}\]`],why:r`The \(\tfrac{1}{2}\) comes from averaging the rotation of two sides:
\[\Delta R = \frac{1}{2}(\Delta\alpha - \Delta\beta)\]`},
{n:"22",q:r`How is the vorticity \(\boldsymbol{\zeta}\) related to \(\boldsymbol{\omega}\) and the curl?`,a:r`\[\boldsymbol{\zeta} = \blank{\nabla\times\mathbf{V}} = \blank{2\boldsymbol{\omega}}\]`,
wrong:[r`\[\boldsymbol{\zeta} = \frac{1}{2}\nabla\times\mathbf{V} = \boldsymbol{\omega}\]`,r`\[\boldsymbol{\zeta} = \nabla\times\mathbf{V} = \frac{1}{2}\boldsymbol{\omega}\]`,r`\[\boldsymbol{\zeta} = \nabla\cdot\mathbf{V} = 2\boldsymbol{\omega}\]`],why:"Vorticity is the curl itself, and the angular velocity is half of it."},
{n:"23",q:"How do you judge if a 2-D flow is irrotational?",a:r`Check that \(\omega_z = 0\), which means:
[[\[\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0\]]]`,
wrong:[r`\[\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} = 0\]`,r`\[\frac{\partial v}{\partial x} + \frac{\partial u}{\partial y} = 0\]`,r`\[\frac{\partial u}{\partial x} - \frac{\partial v}{\partial y} = 0\]`],why:r`In general, \(\nabla\times\mathbf{V} = 0\).
In cylindrical coordinates:
\[\frac{1}{r}\left[\frac{\partial(rV_\theta)}{\partial r} - \frac{\partial V_r}{\partial\theta}\right] = 0\]
With the stream function, \(\nabla^2\psi = 0\).`},
{n:"24",q:r`Is Couette flow, with \(u = u(y)\) and \(v = 0\), rotational or irrotational?`,a:r`Rotational:
\[\omega_z = -\frac{1}{2}\frac{du}{dy} \ne 0\]`,
wrong:[r`Irrotational:
\[\omega_z = 0\]`],why:"Rotation is about whether fluid elements spin, not whether their paths curve. A free vortex has curved streamlines but is irrotational."},
{n:"25",q:"Define circulation.",a:r`\[\Gamma = \blank{\oint_C\mathbf{V}\cdot d\mathbf{r}}\]`,
wrong:[r`\[\Gamma = \iint\mathbf{V}\cdot d\mathbf{A}\]`,r`\[\Gamma = \iint(\nabla\cdot\mathbf{V})\,dA\]`,r`\[\Gamma = \oint_C\mathbf{V}\times d\mathbf{r}\]`],why:"It is the line integral of the tangential velocity around a closed curve: a scalar, defined on a loop rather than at a point."},
{n:"26",q:"What does Stokes' theorem state?",a:r`\[\oint\mathbf{V}\cdot d\mathbf{r} = \blank{\iint(\nabla\times\mathbf{V})\cdot\hat{n}\,dA}\]`,
wrong:[r`\[\oint\mathbf{V}\cdot d\mathbf{r} = \iiint(\nabla\cdot\mathbf{V})\,dV\]`,r`\[\oint\mathbf{V}\cdot d\mathbf{r} = \iint(\nabla\cdot\mathbf{V})\,dA\]`,r`\[\oint\mathbf{V}\cdot d\mathbf{r} = \oiint\mathbf{V}\cdot d\mathbf{S}\]`],why:"It turns a closed line integral into the surface integral of the curl (1-D ↔ 2-D). Green's theorem is the flat 2-D case."},
{n:"27",q:r`What is \(\Gamma\) for an irrotational flow?`,a:"It is [[0]] for any closed loop in the region.",
wrong:["a nonzero constant","the area inside the loop","the vorticity at the loop's centre"],why:r`The converse doesn't hold: \(\Gamma = 0\) on one loop doesn't prove \(\boldsymbol{\zeta} = 0\) everywhere inside, because vorticity can cancel.`},
// ---------- Viscosity and the Navier-Stokes equation ----------
{n:"28",q:"What is a Newtonian fluid?",a:r`One whose shear stress is [[proportional to the shear rate]]:
[[\[\tau_{yx} = \mu\frac{du}{dy}\]]]`,why:r`The shear rate \(\frac{du}{dy}\) equals the angular deformation rate \(\frac{d\alpha}{dt}\).`},
{n:"29",q:"What does Stokes' hypothesis assume about the relation between stress and velocity gradient?",a:"That it is [[linear]].",
wrong:["quadratic","constant","exponential"],why:r`\[\sigma_{xx} &= -p + 2\mu\frac{\partial u}{\partial x} \\ \tau_{xy} &= \mu\left(\frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}\right)\]
Substituted into the momentum equation, it gives the Navier-Stokes equation:
\[\rho\frac{D\mathbf{V}}{Dt} = \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]`},
{n:"30",q:"How is kinematic viscosity related to dynamic viscosity?",a:r`\[\nu = \blank{\frac{\mu}{\rho}}\]`,
wrong:[r`\[\nu = \frac{\rho}{\mu}\]`,r`\[\nu = \mu\rho\]`,r`\[\nu = \frac{\mu}{g}\]`],why:r`- \(\mu\) (Pa·s) relates shear stress to shear rate.
- \(\nu\) (m²/s) is the momentum diffusivity.`},
{n:"31",q:"Write the incompressible Navier-Stokes equation under gravity.",a:r`\[\rho\frac{D\mathbf{V}}{Dt} = \blank{-\nabla p} + \blank{\mu\nabla^2\mathbf{V}} + \blank{\rho\mathbf{g}}\]`,
wrong:[r`\[\rho\frac{D\mathbf{V}}{Dt} = \nabla p + \mu\nabla^2\mathbf{V} + \rho\mathbf{g}\]`,r`\[\rho\frac{D\mathbf{V}}{Dt} = -\nabla p + \mu\nabla\cdot\mathbf{V} + \rho\mathbf{g}\]`,r`\[\rho\frac{D\mathbf{V}}{Dt} = -\nabla p - \mu\nabla^2\mathbf{V} + \rho\mathbf{g}\]`],why:r`Divided by \(\rho\), the terms are:
- Transient: \(\frac{\partial\mathbf{V}}{\partial t}\)
- Convection: \(\mathbf{V}\cdot\nabla\mathbf{V}\)
- Pressure gradient: \(-\frac{1}{\rho}\nabla p\)
- Diffusion: \(\nu\nabla^2\mathbf{V}\)
- Gravity: \(\mathbf{g}\)
The first two are on the left side, the rest on the right.`},
{n:"32",q:"Which depends on the flow direction: convection or diffusion?",a:r`Convection, \(\mathbf{V}\cdot\nabla\).`,
wrong:[r`Diffusion, \(\nu\nabla^2\).`],why:r`Convection is transport by the bulk flow. Diffusion (\(\nu\nabla^2\), \(\alpha\nabla^2\)) is molecular and acts equally in all directions.`},
// ---------- Stream function ----------
{n:"33",q:"Define the 2-D stream function in rectangular coordinates.",a:r`\[u = \blank{\frac{\partial\psi}{\partial y}}, \quad v = \blank{-\frac{\partial\psi}{\partial x}}\]`,
wrong:[r`\[u = \frac{\partial\psi}{\partial x}, \quad v = \frac{\partial\psi}{\partial y}\]`,r`\[u = \frac{\partial\psi}{\partial y}, \quad v = \frac{\partial\psi}{\partial x}\]`,r`\[u = \frac{\partial\psi}{\partial x}, \quad v = -\frac{\partial\psi}{\partial y}\]`],why:r`In cylindrical coordinates:
\[V_r = \frac{1}{r}\frac{\partial\psi}{\partial\theta}, \quad V_\theta = -\frac{\partial\psi}{\partial r}\]`},
{n:"34",q:r`Why does \(\psi\) automatically satisfy continuity?`,a:r`Substituting it into continuity gives zero for any \(\psi\):
\[\frac{\partial^2\psi}{\partial x\,\partial y} - \frac{\partial^2\psi}{\partial y\,\partial x} \equiv 0\]`,why:r`Mixed partial derivatives commute, so any smooth \(\psi\) gives a divergence-free field.`},
{n:"35",q:r`What is true of \(\psi\) along a streamline?`,a:r`It is [[constant]].`,
wrong:["increasing in the flow direction","equal to the local speed","equal to the pressure"],why:r`So \(d\psi = 0\) along it. This follows from the streamline slope:
\[\frac{dy}{dx} = \frac{v}{u}\]
No flow crosses a streamline.`},
{n:"36",q:r`What is the physical meaning of \(\psi_2 - \psi_1\)?`,a:"It is the [[volumetric flow rate]] per unit depth between the two streamlines.",
wrong:["pressure difference","velocity difference","circulation"],why:r`\[Q = \int u\,dy = \psi_2 - \psi_1\]
In 2-D its units are m²/s. Streamlines close together mean high velocity.`},
// ---------- Driving forces and flow types ----------
{n:"37",q:"What are the three driving forces of fluid motion?",a:"[[Pressure gradient]], [[shear stress]] and [[body force]].",why:r`From the momentum equation:
\[\rho\frac{D\mathbf{V}}{Dt} = -\nabla p + \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]`},
{n:"38",q:"What drives Poiseuille flow?",a:"A constant [[pressure gradient]] along a closed channel.",
wrong:["body force","wall velocity","shear stress"],why:r`\(\frac{\partial p}{\partial x}\) is constant. Pipe flow is an example.`},
{n:"39",q:"What drives Couette flow?",a:"[[Viscous shear]] from a [[moving plate]].",
wrong:["Pressure difference, pump","Gravity, inclined plate","Body force, free surface"],why:r`One plate is fixed and the other moves at a constant speed \(U\). Example 9 (rotating cylinders) is also shear-driven.`},
{n:"40",q:"Give an example of a flow driven by a body force.",a:"A gravity-driven film flowing down an incline or over a dam.",
wrong:["Flow in a pipe with a pressure drop.","Flow between a fixed plate and a moving plate.","Flow between two rotating cylinders."],why:r`Example 8: \(\frac{\partial p}{\partial x} = 0\), and the flow is driven by \(\rho g\sin\theta\).`},
{n:"41",q:"What is a conservative velocity field?",a:r`One where the integral \(\int\mathbf{V}\cdot d\mathbf{r}\) between two points is [[path-independent]].`,
wrong:["always zero","equal to the path length","different for every path"],why:r`For any two paths from \(P_1\) to \(P_2\):
\[\int_{C_1}\mathbf{V}\cdot d\mathbf{r} = \int_{C_2}\mathbf{V}\cdot d\mathbf{r}\]`},
{n:"42",q:"How do you judge if a velocity field is conservative?",a:r`If it is [[irrotational]], it is conservative:
[[\[\nabla\times\mathbf{V} = 0\]]]`,why:r`For the loop \(C = C_1 - C_2\), Stokes' theorem gives \(\Gamma = 0\), so:
\[\int_{C_1}\mathbf{V}\cdot d\mathbf{r} = \int_{C_2}\mathbf{V}\cdot d\mathbf{r}\]
Gravity \(\mathbf{g}\) is also conservative.`},
// ---------- Governing equations and boundary conditions ----------
{n:"43",q:"How do integral and differential governing equations differ?",a:r`- Integral: a balance over a [[finite control volume]].
- Differential: an [[exact balance at a point]].`,
wrong:["exact balance at a point, finite control volume","closed surface, single streamline","single streamline, closed surface"],why:"Both come from conservation of mass, momentum and energy."},
{n:"44",q:"What is the no-slip boundary condition, and what type is it?",a:r`The fluid velocity equals the [[wall velocity]]. It is a [[Dirichlet]] condition.`,
wrong:["wall velocity, Neumann","free-stream velocity, Dirichlet","free-stream velocity, Neumann"],why:r`At a fixed wall, \(u = v = 0\). A Dirichlet condition specifies the value itself.`},
{n:"45",q:"What is the free-surface boundary condition, and what type is it?",a:r`\[\frac{\partial u}{\partial y} = \blank{0}, \quad p = \blank{p_0}\]
It is a [[Neumann]] condition for velocity.`,
wrong:["Dirichlet","no-slip","periodic"],why:"A Neumann condition specifies the derivative. It is used in Example 8."},
{n:"46",q:"When does the thermal energy equation reduce to heat conduction?",a:r`When there is [[no flow]], so [[\(\mathbf{V}\cdot\nabla T = 0\)]].`,why:r`This is the case in a still fluid or a solid:
\[\frac{\partial T}{\partial t} = \alpha\nabla^2T + S, \quad \alpha = \frac{k}{\rho C_p}\]
If it is steady, it becomes a Poisson equation:
\[\alpha\nabla^2T + S = 0\]`}
];
return {D};
})());
