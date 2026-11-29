# Calibration

Language for how performance reviews are grouped, rated, and rolled up on the calibration dashboard.

## Structure

**Group**:
A node in the calibration tree. It has a parent **Group**, except at the root, and a level such as team or department. A person belongs to one leaf **Group**.
_Avoid_: Org unit, team (as a record type), department (as a record type)

**Cycle**:
One performance-review calibration run. Every **Calibration session** belongs to one **Cycle**.
_Avoid_: Round, period

**Calibration session**:
One **Group**'s turn in a **Cycle**. It is open or closed. A parent **Group**'s session opens only after every child session has closed, including a child whose **Spread** is hidden.
_Avoid_: Calibration bundle, review round

**Manager**:
The person someone reports to. The reporting line does not decide which **Group** calibrates them. While their **Calibration session** is open, they are the one who changes a **Rating**.
_Avoid_: Calibration owner, people manager

**People Ops admin**:
A person who sees every **Group** and can change a **Rating** after its **Manager** has closed the **Calibration session**.
_Avoid_: HR admin, superuser

**People Partner**:
A person who sees one portfolio of **Groups** and can change a **Rating** after its **Manager** has closed the **Calibration session**.
_Avoid_: HR partner, business partner

## Reviews

**Manager assessment**:
The Craft **Rating**, the Culture **Rating**, and a written justification for each, recorded by a **Manager** for a person.
_Avoid_: Manager review, score

**Self review**:
The employee's Craft **Rating**, Culture **Rating**, and written craft, culture, and what's next.
_Avoid_: User review

**Rating**:
One of Below, Developing, Strong, Exceeding, or Exceptional. A **Manager assessment** has one **Rating** for Craft and one for Culture. A **Self review** has one **Rating** for Craft and one for Culture.
_Avoid_: Score, grade

**Spread**:
The **Group**'s aggregated rating: the unnamed distribution of **Ratings** across the five bands. Each person in it contributes four **Ratings**: Craft and Culture from the **Manager assessment**, and Craft and Culture from the **Self review**.
_Avoid_: Average, mean, overall score

**Hidden spread**:
A **Spread** whose histogram is not drawn, because that **Spread** contains fewer than 5 people. The **Group** is still shown and analysed like any other **Group**. A **Group** with nobody in its **Spread** has no histogram.
_Avoid_: Suppressed team, private group

**Person line**:
A person shown on their leaf **Group**, with no name: the **Manager assessment** and the **Self review**. A parent **Group** does not repeat it.
_Avoid_: Row, employee card, name

**Rollup**:
Inclusion of a **Hidden spread**'s **Ratings** in the parent **Group**'s **Spread** when that parent's **Calibration session** opens. If the parent **Spread** still contains fewer than 5 people, it stays hidden and rolls onward.
_Avoid_: Merge, skip-level

**Flag**:
A **Group** whose own **Spread** has more than 40% of its **Ratings** at Exceeding or Exceptional. Exactly 40% is not a **Flag**. A **Hidden spread** can still be a **Flag**.
_Avoid_: AI flag, alert

**Rating change**:
A change to one **Rating**, made by the **Manager** while their **Calibration session** is open, and by a **People Ops admin** or a **People Partner** after that **Manager** has closed it. It keeps both previous **Ratings**, the written reason, when it changed, and who made it.
_Avoid_: Audit log, calibration history

**AI summary**:
Text on a flagged **Group** that summarises the written justifications and asks a few questions the **Manager** can answer to show why the Exceeding and Exceptional **Ratings** hold. It does not decide the **Flag**, and it is shown even when the **Spread** is hidden.
_Avoid_: AI review, AI decision
