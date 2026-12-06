# Fisher Vee-Ball Torque Calculator

Web app that calculates actuator sizing torque for **Fisher Vee-Ball V150 / V200 / V300** rotary control valves using handbook V-notch composition-seal factors:

```text
TB = A × ΔPshutoff + B
TD = C × ΔPeff
```

Units are **lbf·in**. A power-sizing safety factor of **at least 1.33** is applied (same practice as the Grove calculator).

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://127.0.0.1:3855`.

## Use

1. Choose **NPS**, **max rotation** (60° / 70° for factor C), seal type, and temperature
2. Enter **shutoff ΔP** and **effective flowing ΔP**
3. Optionally raise the customer safety factor above 1.33
4. Read **BTO**, **RUN** (dynamic), and **ETC** plus trim ΔP / Max TD checks

### Quick check

NPS 6, TCM seal, 70°, ΔPshutoff = 150 psi, ΔPeff = 50 psi →  
TB = 1.80×150 + 500 = **770 lbf·in**; TD = 36.0×50 = **1,800 lbf·in**; with SF 1.33 → BTO **1,024**, RUN **2,394** lbf·in.

## Sources

- Emerson Fisher Control Valve Handbook, 5th Ed., §5.12–5.13.1 (A/B/C factors)
- Fisher Vee-Ball V150/V200/V300 bulletin **D101363X012**, Table 10 (max shutoff ΔP by seal/size/temp)

Confirm special trims, attenuators, and project factors with Emerson before release.
