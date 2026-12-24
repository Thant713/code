# Physics Formula Source

Use this as the preferred formula source for physics answers and `/teach` sites.

Source: user-pasted course cheat sheet. Display formulas in LaTeX inside `/teach` websites.

## 1D Motion
- Average Velocity: `v_avg = Δx / Δt`
- Instantaneous Velocity: `v_inst = dx / dt`
- Average Acceleration: `a_avg = Δv / Δt`
- Instantaneous Acceleration: `a_inst = dv / dt`
- Final Velocity: `v_f = v_i + a_x t`
- Final Displacement with Avg. Velocity: `x_f = x_i + (1/2)(v_i + v_f)t`
- Final Displacement with Velocity and Acceleration: `x_f = x_i + v_i t + (1/2)a_x t^2`
- Final Velocity without Time: `v_f^2 = v_i^2 + 2a_x(x_f - x_i)`
- Objects in Freefall: acceleration is `-g`, `g = 9.8 m/s^2`

## Vectors and 2D Motion
- Vector Components, Length: `A = sqrt(A_x^2 + A_y^2)`
- Vector Components, Direction: `θ = tan^-1(A_y / A_x)`
- Unit Vectors: `A_vec = A_x i + A_y j`
- Projectile Motion, Position: `r_f = r_i + v_i t + (1/2)g t^2`
- Projectile Motion, Initial Horizontal Velocity: `v_xi = v_i cos θ`
- Projectile Motion, Initial Vertical Velocity: `v_yi = v_i sin θ`
- Uniform Circular Motion, Centripetal Acceleration: `a_c = v^2 / r`
- Uniform Circular Motion, Overall Acceleration: `|a| = sqrt(a_t^2 + a_c^2)`
- Uniform Circular Motion, Period: `T = 2πr / v`
- Relative Velocity: `r_AB = r_A0 + v_AB t`

## Force and Motion
- Newton's 2nd Law: `ΣF = ma`
- Newton's 3rd Law: `F_12 = -F_21`
- Equilibrium: `ΣF = 0`
- Friction, Kinetic Friction: `F_k = μ_k N`
- Friction, Static Friction: `F_s <= μ_s N`
- Circular Motion Dynamics: `F = ma_c = m(v^2 / r)`

## Work, Energy, and Power
- Scalar/Dot Product: `A dot B = AB cos θ`
- Work, Same Direction as Displacement: `W = FΔr`
- Work, Different Direction to Displacement: `W = FΔr cos θ`
- Work, Work by Varying Force: `W = ∫ F_x dx`
- Hooke's Law: `F_s = -kx`
- Kinetic Energy: `KE = (1/2)mv^2`
- Work-Kinetic Energy Theorem: `ΣW = ΔKE`
- Potential Energy, Gravitational: `U_g = mgΔy`
- Potential Energy, Elastic: `U_s = (1/2)kx^2`
- Conservation of Energy, Mechanical Energy: `E_mech = KE + U`
- Conservation of Energy, Total Energy: `E_tot = KE + U + E_int`
- Conservation of Energy, Non-Conservative Force Absent: `ΔE_mech = 0`
- Conservation of Energy, Non-Conservative Force Present: `ΔE_tot = 0`
- Power: `P = dW / dt`

## Momentum
- Momentum: `p = mv`
- Impulse, Definition: `I = Δp`
- Impulse, For Constant Force: `I = Ft`
- Impulse, For Non-Constant Force: `I = ∫ F dt`
- Collisions, Conservation of Momentum: `p_i = p_f`
- Collisions, Conservation of KE: `KE_i = KE_f`
- Collisions, Perfectly Inelastic: `m_1v_1i + m_2v_2i = (m_1 + m_2)v_f`
- Collisions, Perfectly Elastic Momentum: `m_1v_1i + m_2v_2i = m_1v_1f + m_2v_2f`
- Collisions, Perfectly Elastic KE: `(1/2)m_1v_1i^2 + (1/2)m_2v_2i^2 = (1/2)m_1v_1f^2 + (1/2)m_2v_2f^2`

## Rotation
- Arc Length: `s = rθ`
- Translational Velocity: `v = ωr`
- Translational Acceleration: `a = αr`
- Average Angular Velocity: `ω_avg = Δθ / Δt`
- Instantaneous Angular Velocity: `ω_inst = dθ / dt`
- Instantaneous Angular Acceleration: `α_inst = dω / dt`
- Final Angular Velocity: `ω_f = ω_i + αt`
- Final Angular Displacement: `θ_f = θ_i + ω_i t + (1/2)αt^2`
- Final Angular Velocity without Time: `ω_f^2 = ω_i^2 + 2α(θ_f - θ_i)`
- Final Angular Displacement with Avg. Velocity: `θ_f = θ_i + (1/2)(ω_i + ω_f)t`
- Kinetic Energy of Rotation: `K_rot = (1/2)Iω^2`
- Moment of Inertia, General: `I = ∫ρr^2 dV`
- Moment of Inertia, Sphere: `I = (2/5)mr^2`
- Moment of Inertia, Cylinder: `I = (1/2)mr^2`
- Moment of Inertia, Disk: `I = mr^2`
- Parallel Axis Theorem: `I = I_CM + MD^2`
- Torque, Using Radius: `τ = rF sin φ`
- Torque, Using Perpendicular Distance: `τ = Fd`
- Torque, Net Torque: `Στ = Iα`
- Mass-Energy Equivalence: `E = mc^2`
- Angular Momentum: `L = Iω`
- Angular Momentum, Conservation of Momentum: `L_i = L_f`

## Waves, Oscillations, and SHM
- Wave Number: `k = 2π / λ`
- Wave Equation: `y(x,t) = A sin(kx - ωt + φ)`
- Speed of Wave on a String: `v = sqrt(T / μ)`
- Simple Harmonic Motion, General Equation: `x(t) = A cos(ωt + φ)`
- Simple Harmonic Motion, Acceleration: `a_x = -ω^2x`
- Simple Harmonic Motion, Angular Frequency: `ω = sqrt(k / m)`
- Simple Harmonic Motion, Period: `T = 2π / ω`
- Simple Harmonic Motion, Frequency: `f = ω / 2π = 1 / T`
- Simple Harmonic Motion, Energy: `E_mech = (1/2)kA^2`
- Simple Harmonic Motion, Velocity: `v = ±ω sqrt(A^2 - x^2)`
- SHM and the Pendulum, Period: `T = 2π sqrt(L / g)`
- SHM and the Pendulum, Physical Pendulum: `T = 2π sqrt(I / dmg)`

## Sound and EM Waves
- Bulk Modulus: `B = -ΔP / (ΔV / V)`
- Sound Wave Displacement: `s(x,t) = s_max cos(kx - ωt)`
- Sound Wave Pressure, Including Bulk Modulus: `ΔP = B s_max sin(kx - ωt)`
- Sound Wave Pressure, Without Bulk Modulus: `ΔP_max = ρvωs_max`
- Density: `ρ = m / V`
- Speed of Sound, Formula: `v = sqrt(B / ρ)`
- Speed of Sound, Dependence on Temperature: `v = 331 sqrt(1 + T_C / 273)`
- EM Waves, Electrical Component: `E = E_max sin(kx - ωt)`
- EM Waves, Magnetic Component: `B = B_max sin(kx - ωt)`
- Intensity of a Sound Wave, Per Unit Area: `I = ΔP_max^2 / (2ρv)`
- Intensity of a Sound Wave, In Three Dimensions: `I = P_avg / (4πr^2)`
- Sound Levels in Decibels: `β = 10 log(I / I_0)`
- Doppler Effect: `f' = ((v + v_o) / (v - v_s))f`
- Superposition: `y = 2A sin(kx - ωt + φ/2) cos(φ/2)`
- Interference: `path difference / λ x 2π = phase difference`
- Standing Waves on a String, Formula: `y = 2A sin(kx) cos(ωt)`
- Standing Waves on a String, Amplitude: `amp = 2A sin(kx)`
- Standing Waves on a String, Nodes: `x = nλ / 2`
- Standing Waves on a String, Antinodes: `x = nλ / 4`, `n = 1, 3, 5, ...`
- Boundary Conditions on a String: `f_n = (n / 2L)sqrt(T / μ)`
- Standing Waves in an Air Column, Closed Pipe: `f_n = nv / 4L`, `n = 1, 3, 5, ...`
- Standing Waves in an Air Column, Open Pipe: `f_n = nv / 2L`, `n = 1, 2, 3, ...`
- Standing Waves in an Air Column, End Effects: `L = nλ / 2 - 2 x end effects`

## Fluids
- Fluids at Rest, Density: `ρ = m / V`
- Fluids at Rest, Pressure: `P = F / A`
- Fluids at Rest, Pressure in Liquids: `p = p_0 + ρgd`
- Fluids at Rest, Gauge Pressure: `p_g = p - 1 atm`
- Fluids at Rest, Barometers: `p_atm = ρgh`
- Fluids at Rest, Manometers: `p_abs = 1 atm + ρgh`
- Fluids at Rest, Archimedes Principle: `F_B = ρ_f V_f g`
- Fluids in Motion, Equation of Continuity: `v_1A_1 = v_2A_2`
- Fluids in Motion, Bernoulli's Equation: `p_1 + (1/2)ρv_1^2 + ρgy_1 = p_2 + (1/2)ρv_2^2 + ρgy_2`

## Ray Optics
- Refraction: `n_1 sin θ_1 = n_2 sin θ_2`
- Total Internal Reflection: `θ_c = sin^-1(n_2 / n_1)`
- Spherical Mirrors, Focal Length: `f = (1/2)r`
- Spherical Mirrors, Image Distance: `1 / p + 1 / i = 1 / f`
- Image Formation, Magnification: `m = -i / p`
- Thin Lens Equations, Focal Length: `1 / f = (n - 1)(1 / r_1 - 1 / r_2)`
- Thin Lens Equations, Focal Length, Convex Lens: `1 / f = (n - 1) / r_1`
- Thin Lens Equations, Thin Lens Equation in i: `i = pf / (p - f)`
- Thin Lens Equations, Thin Lens Equation in P: `p = if / (i - f)`
- Thin Lens Equations, Magnification in terms of P and f: `m = f / (p - f)`
- Thin Lens Equations, Magnification in terms of i and f: `m = (i - f) / f`
- Two Lens System: `m_tot = m_1m_2`
- Optical Instruments, Simple Magnifying Lens: `m = 25 / f`
- Optical Instruments, Compound Microscope: `m = -(s / f_obj)(25 / f_eye)`
- Optical Instruments, Refracting Telescope: `m = -f_obj / f_eye`

## Wave Optics
- Path Difference, Constructive: `Δr = mλ`
- Path Difference, Destructive: `Δr = (m + 1/2)λ`
- Interference of Light in Double Slit, Angles for Bright Fringes: `θ_m = mλ / d`
- Interference of Light in Double Slit, Distances of Bright Fringes: `y_m = Lmλ / d`
- Interference of Light in Double Slit, Angles for Dark Fringes: `θ'_m = (m + 1/2)λ / d`
- Interference of Light in Double Slit, Distances of Dark Fringes: `y'_m = (m + 1/2)Lλ / d`
- Interference of Light in Double Slit, Distances Between Fringes: `Δy = λL / d`
- Interference of Light in Single Slit, Angles for Dark Fringes: `θ_p = pλ / a`
- Interference of Light in Single Slit, Distances for Dark Fringes: `y_p = pλL / a`
- Interference of Light in Single Slit, Width of Central Maximum: `w = 2λL / a`
- Circular Aperture Diffraction: `w = 2.44λL / D`
- Interferometer: `d = Nλ / 2`

## Charge
- Coulomb's Law: `F = Kq_1q_2 / r^2`
- Electrical Field, Vector Equation: `E = F / q`
- Electrical Field, Electrical Field of a Point Charge: `E = Kq / r^2`
- Electrical Potential: `U_elec = Vq`

## Electrical Circuits
- Current, Definition: `I = Δq / Δt`
- Current, Conservation of Charge: `ΣI_in = ΣI_out`
- Ohm's Law: `I = ΔV / R`
- Power and Energy, Power Delivered by an emf: `P_emf = Iε`
- Power and Energy, Power Dissipated by a Resistor: `P_R = ΔV_R^2 / R`

## Units and Constants
- `g = 9.8 m/s^2`
- `N = kg m/s^2`
- `J = Nm = kg m^2/s^2`
- `W = J/s`
- `1 hp = 746 W`
- `Pa = N/m^2`
- `e = -1.60 x 10^-19 C`
- `K = 8.99 x 10^9 N m^2/C^2`
- `V = J/C`
- `A = C/s`
- `Ω = V/A`
