/* Fluid Dynamics 2 · Midterm 1, Part 1
   Registered as "fluids2/midterm1" (must match the course and exam ids in data/courses.js). No chapters: n is the card number. */
FC.register("fluids2/midterm1",(()=>{
/* Cards: {n, q, a, why, mis (optional common mistake), chk (optional: verify against notes)}.
   Add ch (and optionally lec) to group cards by chapter; cards without ch are listed together. */
/* r`…` text can hold equations, lists and new lines; see "Text format" in HOW-TO-ADD.md. */
const r=String.raw;
const D=[
{n:"1",q:"Incompressibility test #1: condition on density?",a:r`\(\rho\) = constant, so:
\[\frac{D\rho}{Dt} = 0\]`,why:r`Any time or space derivative of \(\rho\) is zero. 'Constant mass flow rate' is a steady-flow statement and also holds for compressible flow.`},
{n:"2",q:"Incompressibility test #2: condition on the velocity field?",a:r`\[\nabla\cdot\mathbf{V} = 0\]
In components:
\[\frac{\partial u}{\partial x} + \frac{\partial v}{\partial y} + \frac{\partial w}{\partial z} = 0\]`,why:"Divergence-free: no net volume flux out of any infinitesimal control volume (no sources or sinks). Write it in components."},
{n:"3",q:"Define the material derivative.",a:r`\[\frac{D(\;)}{Dt} = \frac{\partial(\;)}{\partial t} + \mathbf{V}\cdot\nabla(\;)\]`,why:"Rate of change of a quantity following a fluid particle = transient rate + convective rate."},
{n:"4",q:r`What does the transient term \(\frac{\partial(\;)}{\partial t}\) represent?`,a:"Change with time at a fixed point",why:"Zero for steady flow. Picture a fixed thermometer whose reading drifts over time."},
{n:"5",q:r`What does the convective term \(\mathbf{V}\cdot\nabla(\;)\) represent?`,a:"Change because the particle moves to where the field differs",why:r`Needs both \(\mathbf{V} \ne 0\) and \(\nabla(\;) \ne 0\). For velocity, \(\mathbf{V}\cdot\nabla\mathbf{V}\) is the convective acceleration.`},
{n:"6",q:"Can a steady flow have nonzero acceleration?",a:r`Yes, through convective acceleration \(\mathbf{V}\cdot\nabla\mathbf{V}\)`,why:r`Steady means \(\frac{\partial\mathbf{V}}{\partial t} = 0\), but particles still speed up through a converging nozzle.`},
{n:"7",q:"Number of components: scalar, vector, second-order tensor?",a:"1, 3, 9",why:"Scalar = order 0, vector = order 1, tensor = 3×3. All are functions of t and r."},
{n:"8",q:"Give one example each of a scalar, vector and tensor field.",a:r`- Scalar: \(p\) or \(T\)
- Vector: \(\mathbf{V}\), \(\nabla p\)
- Tensor: stress \(\boldsymbol{\tau}\), \(\nabla\mathbf{V}\)`,why:"A vector is a 1st-order tensor; a scalar is a 0th-order tensor."},
{n:"9",q:"How does the gradient change tensor order?",a:"Increases it by 1",why:r`- Scalar → vector (\(\nabla p\))
- Vector → tensor (\(\nabla\mathbf{V}\))`},
{n:"10",q:"How does the divergence change tensor order?",a:"Decreases it by 1",why:r`- Vector → scalar (\(\nabla\cdot\mathbf{V}\))
- Tensor → vector (\(\nabla\cdot\boldsymbol{\tau}\))`},
{n:"11",q:"What is the gradient of a vector?",a:r`A tensor: the velocity gradient tensor \(\nabla\mathbf{V}\)`,why:r`9 components, \(\frac{\partial V_j}{\partial x_i}\) (Ch1 Eq. 5).`},
{n:"12",q:"What is the divergence of a tensor, and where does it appear?",a:r`A vector: \(\nabla\cdot\boldsymbol{\tau}\) in the momentum equation`,why:r`\[\rho\frac{D\mathbf{V}}{Dt} = \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]
It is the net surface force per unit volume.`},
{n:"13",q:"State the divergence (Gauss's) theorem.",a:r`\[\iiint\nabla\cdot\mathbf{A}\,dV = \oiint\mathbf{A}\cdot d\mathbf{S}\]`,why:"Relates a volume integral of the divergence to the flux through the closed bounding surface (3-D ↔ 2-D)."},
{n:"14",q:r`Physical meaning of the divergence of \(\mathbf{A}\) at a point P?`,a:r`Net flux of \(\mathbf{A}\) out of an infinitesimal CV around P, per unit volume`,why:r`\[\text{div }\mathbf{A} = \lim_{V\to 0}\frac{1}{V}\oiint\mathbf{A}\cdot\hat{n}\,dS\]`},
{n:"15",q:r`\[\nabla\cdot(\nabla\times\mathbf{a}) = \;?\]`,a:"0",why:"Div of curl is identically zero; mixed second derivatives cancel in pairs."},
{n:"16",q:r`\[\nabla\times(\nabla\phi) = \;?\]`,a:"0 (zero vector)",why:"Curl of a gradient is identically zero, so a gradient field is always irrotational."},
{n:"17",q:"What is Laplace's equation, and what is a solution called?",a:r`\[\nabla^2\phi = 0\]
A solution is called a harmonic function.`,why:r`Fluids example: stream function of irrotational 2-D flow, \(\nabla^2\psi = 0\).`},
{n:"18",q:"What is Poisson's equation? Give an example.",a:r`\[\nabla^2\phi = f(x, y, z) \ne 0\]`,why:r`- Steady conduction with a source: \(\alpha\nabla^2T + S = 0\)
- Rotating 2-D flow: \(\nabla^2\psi = -2\omega_z\)
Laplace is the case \(f \equiv 0\).`},
{n:"19",q:"Name the four basic motions of a fluid element.",a:"Translation, rotation, angular deformation, linear deformation",why:"Moves · turns as one piece · angle between sides changes · stretches/contracts normally."},
{n:"20",q:"Which two basic motions involve angular motion?",a:"Rotation and angular deformation",why:r`\[\omega_z &= \frac{1}{2}\left(\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y}\right) \\ S_z &= \frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}\]`},
{n:"21",q:"How is angular velocity ω related to the curl of velocity?",a:r`\[\boldsymbol{\omega} = \frac{1}{2}\nabla\times\mathbf{V}\]`,why:r`The ½ comes from averaging two sides:
\[\Delta R = \frac{1}{2}(\Delta\alpha - \Delta\beta)\]`},
{n:"22",q:"How is vorticity ζ related to ω and the curl?",a:r`\[\boldsymbol{\zeta} = \nabla\times\mathbf{V} = 2\boldsymbol{\omega}\]`,why:"Vorticity is the curl itself; angular velocity is half of it."},
{n:"23",q:"How do you judge if a 2-D flow is irrotational?",a:r`Check that \(\omega_z = 0\), which means:
\[\frac{\partial v}{\partial x} - \frac{\partial u}{\partial y} = 0\]`,why:r`In general, \(\nabla\times\mathbf{V} = 0\).
In cylindrical coordinates:
\[\frac{1}{r}\left[\frac{\partial(rV_\theta)}{\partial r} - \frac{\partial V_r}{\partial\theta}\right] = 0\]
With the stream function, \(\nabla^2\psi = 0\).`},
{n:"24",q:r`Couette flow, \(u = u(y)\), \(v = 0\): rotational or irrotational?`,a:r`Rotational:
\[\omega_z = -\frac{1}{2}\frac{du}{dy} \ne 0\]`,why:"Rotation is about element spin, not path shape. A free vortex has curved streamlines but is irrotational."},
{n:"25",q:"Define circulation.",a:r`\[\Gamma = \oint_C\mathbf{V}\cdot d\mathbf{r}\]`,why:"Line integral of tangential velocity around a closed curve. Scalar, on a loop (global)."},
{n:"26",q:"What does Stokes' theorem relate?",a:r`\[\oint\mathbf{V}\cdot d\mathbf{r} = \iint(\nabla\times\mathbf{V})\cdot\hat{n}\,dA\]`,why:"A closed line integral to the surface integral of the curl (1-D ↔ 2-D). Green's theorem is the flat 2-D case."},
{n:"27",q:r`What is \(\Gamma\) for an irrotational flow?`,a:"0 for any closed loop in the region",why:r`\(\Gamma = 0\) on one loop doesn't prove \(\boldsymbol{\zeta} = 0\) everywhere inside; vorticity can cancel.`},
{n:"28",q:"What is a Newtonian fluid?",a:r`Shear stress is proportional to shear rate:
\[\tau_{yx} = \mu\frac{du}{dy}\]`,why:r`Shear rate \(\frac{du}{dy}\) equals the angular deformation rate \(\frac{d\alpha}{dt}\).`},
{n:"29",q:"What does Stokes' hypothesis assume?",a:"Linear stress–velocity-gradient relation",why:r`\[\sigma_{xx} &= -p + 2\mu\frac{\partial u}{\partial x} \\ \tau_{xy} &= \mu\left(\frac{\partial v}{\partial x} + \frac{\partial u}{\partial y}\right)\]
Substituted into the momentum equation, it gives Navier-Stokes:
\[\rho\frac{D\mathbf{V}}{Dt} = \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]`},
{n:"30",q:"Dynamic vs kinematic viscosity?",a:r`\[\nu = \frac{\mu}{\rho}\]`,why:r`- \(\mu\) (Pa·s) relates stress to shear rate.
- \(\nu\) (m²/s) is momentum diffusivity.`},
{n:"31",q:"Write the incompressible Navier-Stokes equation under gravity.",a:r`\[\rho\frac{D\mathbf{V}}{Dt} = -\nabla p + \mu\nabla^2\mathbf{V} + \rho\mathbf{g}\]`,why:r`Divided by \(\rho\), the terms are:
- Transient: \(\frac{\partial\mathbf{V}}{\partial t}\)
- Convection: \(\mathbf{V}\cdot\nabla\mathbf{V}\)
- Pressure gradient: \(-\frac{1}{\rho}\nabla p\)
- Diffusion: \(\nu\nabla^2\mathbf{V}\)
- Gravity: \(\mathbf{g}\)
The first two are on the left side, the rest on the right.`},
{n:"32",q:"Convection vs diffusion: which depends on flow direction?",a:"Convection (V·∇)",why:"Convection is macro-scale flow. Diffusion (ν∇², α∇²) is molecular (Brownian) and acts in all directions."},
{n:"33",q:"Define the 2-D stream function (rectangular).",a:r`\[u = \frac{\partial\psi}{\partial y}, \quad v = -\frac{\partial\psi}{\partial x}\]`,why:r`Cylindrical:
\[V_r = \frac{1}{r}\frac{\partial\psi}{\partial\theta}, \quad V_\theta = -\frac{\partial\psi}{\partial r}\]`},
{n:"34",q:r`Why does \(\psi\) automatically satisfy continuity?`,a:r`\[\frac{\partial^2\psi}{\partial x\partial y} - \frac{\partial^2\psi}{\partial y\partial x} \equiv 0\]`,why:r`Mixed partials commute, so any smooth \(\psi\) gives a divergence-free field.`},
{n:"35",q:r`What is true of \(\psi\) along a streamline?`,a:r`It is constant (\(d\psi = 0\))`,why:r`Follows from the streamline slope:
\[\frac{dy}{dx} = \frac{v}{u}\]
No flow crosses a streamline.`},
{n:"36",q:r`Physical meaning of \(\psi_2 - \psi_1\)?`,a:"Volumetric flow rate per unit depth between the two streamlines",why:r`\[Q = \int u\,dy = \psi_2 - \psi_1\]
In 2-D the units are m²/s. Streamlines close together → high velocity.`},
{n:"37",q:"Three driving forces for flow motion?",a:"Pressure gradient, shear stress, body force",why:r`From the momentum equation:
\[\rho\frac{D\mathbf{V}}{Dt} = -\nabla p + \nabla\cdot\boldsymbol{\tau} + \rho\mathbf{f}\]`},
{n:"38",q:"Poiseuille flow is driven by?",a:"A constant pressure gradient in a closed channel",why:r`\(\frac{\partial p}{\partial x}\) = constant, e.g. pipe flow.`},
{n:"39",q:"Couette flow is driven by?",a:"Viscous shear from a moving plate",why:"One plate fixed, the other at constant speed U. Example 9 (rotating cylinders) is also shear-driven."},
{n:"40",q:"Example of body-force-driven flow?",a:"Gravity-driven film down an incline / over a dam",why:r`Example 8: \(\frac{\partial p}{\partial x} = 0\), driven by \(\rho g\sin\theta\).`},
{n:"41",q:"What is a conservative velocity field?",a:r`\(\int\mathbf{V}\cdot d\mathbf{r}\) between two points is path-independent`,why:r`For any two paths from \(P_1\) to \(P_2\):
\[\int_{C_1}\mathbf{V}\cdot d\mathbf{r} = \int_{C_2}\mathbf{V}\cdot d\mathbf{r}\]`},
{n:"42",q:"How do you judge if a velocity field is conservative?",a:r`If it is irrotational, it is conservative:
\[\nabla\times\mathbf{V} = 0\]`,why:r`For the loop \(C = C_1 - C_2\), Stokes' theorem gives \(\Gamma = 0\), so:
\[\int_{C_1}\mathbf{V}\cdot d\mathbf{r} = \int_{C_2}\mathbf{V}\cdot d\mathbf{r}\]
Gravity \(\mathbf{g}\) is also conservative.`},
{n:"43",q:"Integral vs differential governing equations?",a:"Integral: finite control volume · Differential: exact balance at a point",why:"Both come from mass, momentum and energy conservation."},
{n:"44",q:"No-slip boundary condition, and its type?",a:r`Fluid velocity = wall velocity (\(u = v = 0\) at a fixed wall). It is a Dirichlet condition.`,why:"Dirichlet specifies the value."},
{n:"45",q:"Free-surface boundary condition, and its type?",a:r`\[\frac{\partial u}{\partial y} = 0, \quad p = p_0\]
It is a Neumann condition for velocity.`,why:"Neumann specifies the derivative. Used in Example 8."},
{n:"46",q:"When does the thermal energy equation reduce to heat conduction?",a:r`When there is no flow (still fluid or solid), so \(\mathbf{V}\cdot\nabla T = 0\)`,why:r`\[\frac{\partial T}{\partial t} = \alpha\nabla^2T + S, \quad \alpha = \frac{k}{\rho C_p}\]
If steady, it becomes a Poisson equation:
\[\alpha\nabla^2T + S = 0\]`}
];
return {D};
})());
