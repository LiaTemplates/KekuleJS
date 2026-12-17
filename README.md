<!--
author:   Yannik Höll

email:    labruzzler@gmail.com

version:  0.2.1

language: en

narrator: US English Female

comment:  Show chemical structures in 2D and 3D, draw them in an editor and check them in quizzes, with Kekule.js and OpenBabel.

script: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
        https://cdn.jsdelivr.net/npm/kekule@1.0.4/dist/kekule.min.js
        kekule-lia.js

link:   https://cdn.jsdelivr.net/npm/kekule@1.0.4/dist/themes/default/kekule.css

attribute: [Kekule.js](https://partridgejiang.github.io/Kekule.js/)
           by Chen Jiang is licensed under [MIT](https://github.com/partridgejiang/Kekule.js/blob/master/LICENSE),
           [Open Babel](https://openbabel.org) (loaded on demand by Kekule.js)
           is licensed under [GPL-2.0](https://github.com/openbabel/openbabel/blob/master/COPYING)

@Kekule.molecule2d: @Kekule._data(@uid,2D,cml,```@0```)

@Kekule.molecule3d: @Kekule._data(@uid,3D,cml,```@0```)

@Kekule.load2d: @Kekule._data(@uid,2D,@0,```@1```)

@Kekule.load3d: @Kekule._data(@uid,3D,@0,```@1```)

@Kekule.load: @Kekule._data(@uid,3D,url,```@0```)

@Kekule.load.2d: @Kekule._data(@uid,2D,url,```@0```)

@Kekule.eval2d: @Kekule._view(@uid,2D,@0,'@'input')

@Kekule.eval3d: @Kekule._view(@uid,3D,@0,'@'input')

@Kekule._data: @Kekule._view(@0,@1,@2,```'@'3'```)

@Kekule._view
<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100) // header scripts may still be loading
  const box = document.getElementById('kekule_@0')
  if (box && box.getAttribute('role') === 'alert') { // remove the error of the last run
    box.textContent = ''
    box.setAttribute('role', 'figure')
  }
  KekuleLia.view('kekule_@0', '@1', '@2', @3)
    .then(() => send.lia('LIA: stop'))
    .catch(e => {
      // the macro runs as a standalone script and below code blocks, where send.lia
      // takes its arguments in a different order, so show the error in its own element
      const box = document.getElementById('kekule_@0')
      delete box.kekule
      box.textContent = 'Kekule: ' + (e.message || e)
      box.setAttribute('role', 'alert')
      send.lia('LIA: stop')
    })
})()
"LIA: wait"
</script>

<div id="kekule_@0" role="figure" aria-label="@1 structure viewer"></div>
@end

@Kekule.editor: @Kekule._editor(@uid)

@Kekule._editor
<div id="kekule_@0" role="figure" aria-label="structure editor"></div>
<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100)
  KekuleLia.editor('kekule_@0')
})()
"LIA: stop"
</script>
@end

@Kekule.quiz: @Kekule._quiz(@uid,```@0```)

@Kekule._quiz
<div id="kekule_@0" role="figure" aria-label="structure editor"></div>
<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100)
  KekuleLia.editor('kekule_@0', true)
})()
"LIA: stop"
</script>

[[!]]
<script>KekuleLia.check('kekule_@0', '@'1')</script>
@end

@Kekule.periodicTable: @Kekule._periodicTable(@uid,@0)

@Kekule._periodicTable
<div style="text-align: center" id="kekule_@0"></div>

<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100)
  new Kekule.ChemWidget.PeriodicTable(document)
    .setUseMiniMode("@1" !== "large")
    .setEnableSelect(true)
    .setDisplayedComponents(['symbol', 'name', 'atomicNumber'])
    .appendToElem(document.getElementById("kekule_@0"))
})()
"LIA: stop"
</script>
@end

-->

# Kekule.js - Template

This template draws chemical structures in 2D and 3D, offers a structure
editor and checks drawn structures in quizzes. It uses
[Kekule.js](https://partridgejiang.github.io/Kekule.js/) and, only when needed,
its [Open Babel](https://openbabel.org) extension.

Import it via (pinned / latest):

`import: https://raw.githubusercontent.com/LiaTemplates/KekuleJS/0.2.1/README.md`

`import: https://raw.githubusercontent.com/LiaTemplates/KekuleJS/master/README.md`

[KekuleJS Source](https://github.com/partridgejiang/Kekule.js) <br>
[LiaScript Page](https://liascript.github.io/course/?https://raw.githubusercontent.com/liaTemplates/KekuleJS/master/README.md#1)

## Formats

Kekule.js reads the following formats by itself:

| Format | Name |
| ------ | ---- |
| `cml`  | Chemical Markup Language |
| `mol`, `mol3k` | MDL Molfile V2000 / V3000 |
| `sd`   | MDL SD file |
| `rxn`, `rxn3k` | MDL reaction file |
| `Kekule-JSON`, `Kekule-XML` | Kekule's own formats |

For every other format, such as `smi` (SMILES), `xyz`, `pdb`, `cif` or `mol2`,
the template loads Open Babel (about 8 MB) the first time it is needed. Open
Babel also creates missing coordinates: a SMILES string gets a 2D layout or a
3D geometry, a 2D structure shown in 3D gets a real 3D geometry with hydrogens.

# `@Kekule.molecule2d`

Put the CML representation of the molecule into a code block and add the macro
`@Kekule.molecule2d` to the first line of the block.

``` xml
<cml xmlns="http://www.xml-cml.org/schema">
  <molecule>
    <atomArray>
      <atom id="a1588768090561" elementType="C" x2="0.4125" y2="0.6348"/>
      <atom id="a1588768090562" elementType="C" x2="-0.4125" y2="0.6348"/>
      <atom id="a1588768090563" elementType="C" x2="-0.6674" y2="-0.1498"/>
      <atom id="a1588768090564" elementType="N" x2="0" y2="-0.6348"/>
      <atom id="a1588768090565" elementType="C" x2="0.6674" y2="-0.1498"/>
    </atomArray>
    <bondArray>
      <bond id="b1588768090566" order="S" atomRefs2="a1588768090561 a1588768090562"/>
      <bond id="b1588768090567" order="D" atomRefs2="a1588768090562 a1588768090563"/>
      <bond id="b1588768090568" order="S" atomRefs2="a1588768090563 a1588768090564"/>
      <bond id="b1588768090569" order="S" atomRefs2="a1588768090564 a1588768090565"/>
      <bond id="b1588768090570" order="D" atomRefs2="a1588768090565 a1588768090561"/>
    </bondArray>
  </molecule>
</cml>
```

The code above gets rendered as this molecule:

``` xml @Kekule.molecule2d
<cml xmlns="http://www.xml-cml.org/schema">
  <molecule>
    <atomArray>
      <atom id="a1588768090561" elementType="C" x2="0.4125" y2="0.6348"/>
      <atom id="a1588768090562" elementType="C" x2="-0.4125" y2="0.6348"/>
      <atom id="a1588768090563" elementType="C" x2="-0.6674" y2="-0.1498"/>
      <atom id="a1588768090564" elementType="N" x2="0" y2="-0.6348"/>
      <atom id="a1588768090565" elementType="C" x2="0.6674" y2="-0.1498"/>
    </atomArray>
    <bondArray>
      <bond id="b1588768090566" order="S" atomRefs2="a1588768090561 a1588768090562"/>
      <bond id="b1588768090567" order="D" atomRefs2="a1588768090562 a1588768090563"/>
      <bond id="b1588768090568" order="S" atomRefs2="a1588768090563 a1588768090564"/>
      <bond id="b1588768090569" order="S" atomRefs2="a1588768090564 a1588768090565"/>
      <bond id="b1588768090570" order="D" atomRefs2="a1588768090565 a1588768090561"/>
    </bondArray>
  </molecule>
</cml>
```

# `@Kekule.molecule3d`

The same for 3D: put the CML into a code block with `@Kekule.molecule3d` in its
first line. This CML has 2D coordinates only, so Open Babel computes a 3D
geometry with hydrogens. Drag to rotate, scroll to zoom, the toolbar switches
between ball-and-stick, sticks and space-filling.

``` xml
<cml xmlns="http://www.xml-cml.org/schema">
  <molecule id="m1">
    <atomArray>
      <atom id="a4" elementType="C" x2="13.1708" y2="37.8126"/>
      <atom id="a11" elementType="N" x2="12.3867" y2="37.557500000000005"/>
      <atom id="a5" elementType="C" x2="13.1708" y2="38.637600000000006"/>
      <atom id="a3" elementType="N" x2="13.8865" y2="37.3986"/>
      <atom id="a14" elementType="C" x2="12.3867" y2="35.91630000000001"/>
      <atom id="a7" elementType="C" x2="11.9012" y2="38.225"/>
      <atom id="a6" elementType="C" x2="13.8865" y2="39.050000000000004"/>
      <atom id="a8" elementType="N" x2="12.3867" y2="38.8926"/>
      <atom id="a2" elementType="C" x2="14.6007" y2="37.8126"/>
      <atom id="a15" elementType="O" x2="11.270199999999999" y2="36.330200000000005"/>
      <atom id="a13" elementType="C" x2="11.9655" y2="35.432300000000005"/>
      <atom id="a21" elementType="H" x2="12.3867" y2="35.2079"/>
      <atom id="a1" elementType="N" x2="14.6007" y2="38.637600000000006"/>
      <atom id="a9" elementType="O" x2="13.8865" y2="39.875"/>
      <atom id="a10" elementType="N" x2="15.3178" y2="37.3986"/>
      <atom id="a16" elementType="C" x2="10.1478" y2="35.91630000000001"/>
      <atom id="a12" elementType="C" x2="10.5778" y2="35.432300000000005"/>
      <atom id="a19" elementType="H" x2="11.9655" y2="35.858000000000004"/>
      <atom id="a17" elementType="H" x2="11.9655" y2="34.88720000000001"/>
      <atom id="a22" elementType="C" x2="10.1478" y2="36.578"/>
      <atom id="a23" elementType="H" x2="10.1478" y2="35.2079"/>
      <atom id="a18" elementType="O" x2="10.5778" y2="34.88720000000001"/>
      <atom id="a20" elementType="H" x2="10.5778" y2="35.858000000000004"/>
      <atom id="a24" elementType="O" x2="9.4322" y2="36.9919"/>
    </atomArray>
    <bondArray>
      <bond id="b25" order="S" atomRefs2="a4 a11"/>
      <bond id="b4" order="D" atomRefs2="a4 a5"/>
      <bond id="b3" order="S" atomRefs2="a4 a3"/>
      <bond id="b23" order="S" atomRefs2="a11 a14"/>
      <bond id="b26" order="S" atomRefs2="a11 a7"/>
      <bond id="b5" order="S" atomRefs2="a5 a6"/>
      <bond id="b8" order="S" atomRefs2="a5 a8"/>
      <bond id="b2" order="D" atomRefs2="a3 a2"/>
      <bond id="b13" order="S" atomRefs2="a14 a15"/>
      <bond id="b12" order="S" atomRefs2="a14 a13"/>
      <bond id="b20" order="S" atomRefs2="a14 a21"/>
      <bond id="b7" order="D" atomRefs2="a7 a8"/>
      <bond id="b6" order="S" atomRefs2="a6 a1"/>
      <bond id="b9" order="D" atomRefs2="a6 a9"/>
      <bond id="b1" order="S" atomRefs2="a2 a1"/>
      <bond id="b10" order="S" atomRefs2="a2 a10"/>
      <bond id="b14" order="S" atomRefs2="a15 a16"/>
      <bond id="b11" order="S" atomRefs2="a13 a12"/>
      <bond id="b18" order="S" atomRefs2="a13 a19"/>
      <bond id="b16" order="S" atomRefs2="a13 a17"/>
      <bond id="b15" order="S" atomRefs2="a16 a12"/>
      <bond id="b21" order="S" atomRefs2="a16 a22"/>
      <bond id="b22" order="S" atomRefs2="a16 a23"/>
      <bond id="b17" order="S" atomRefs2="a12 a18"/>
      <bond id="b19" order="S" atomRefs2="a12 a20"/>
      <bond id="b24" order="S" atomRefs2="a22 a24"/>
    </bondArray>
  </molecule>
</cml>
```

The code above gets rendered as this molecule:

``` xml @Kekule.molecule3d
<cml xmlns="http://www.xml-cml.org/schema">
  <molecule id="m1">
    <atomArray>
      <atom id="a4" elementType="C" x2="13.1708" y2="37.8126"/>
      <atom id="a11" elementType="N" x2="12.3867" y2="37.557500000000005"/>
      <atom id="a5" elementType="C" x2="13.1708" y2="38.637600000000006"/>
      <atom id="a3" elementType="N" x2="13.8865" y2="37.3986"/>
      <atom id="a14" elementType="C" x2="12.3867" y2="35.91630000000001"/>
      <atom id="a7" elementType="C" x2="11.9012" y2="38.225"/>
      <atom id="a6" elementType="C" x2="13.8865" y2="39.050000000000004"/>
      <atom id="a8" elementType="N" x2="12.3867" y2="38.8926"/>
      <atom id="a2" elementType="C" x2="14.6007" y2="37.8126"/>
      <atom id="a15" elementType="O" x2="11.270199999999999" y2="36.330200000000005"/>
      <atom id="a13" elementType="C" x2="11.9655" y2="35.432300000000005"/>
      <atom id="a21" elementType="H" x2="12.3867" y2="35.2079"/>
      <atom id="a1" elementType="N" x2="14.6007" y2="38.637600000000006"/>
      <atom id="a9" elementType="O" x2="13.8865" y2="39.875"/>
      <atom id="a10" elementType="N" x2="15.3178" y2="37.3986"/>
      <atom id="a16" elementType="C" x2="10.1478" y2="35.91630000000001"/>
      <atom id="a12" elementType="C" x2="10.5778" y2="35.432300000000005"/>
      <atom id="a19" elementType="H" x2="11.9655" y2="35.858000000000004"/>
      <atom id="a17" elementType="H" x2="11.9655" y2="34.88720000000001"/>
      <atom id="a22" elementType="C" x2="10.1478" y2="36.578"/>
      <atom id="a23" elementType="H" x2="10.1478" y2="35.2079"/>
      <atom id="a18" elementType="O" x2="10.5778" y2="34.88720000000001"/>
      <atom id="a20" elementType="H" x2="10.5778" y2="35.858000000000004"/>
      <atom id="a24" elementType="O" x2="9.4322" y2="36.9919"/>
    </atomArray>
    <bondArray>
      <bond id="b25" order="S" atomRefs2="a4 a11"/>
      <bond id="b4" order="D" atomRefs2="a4 a5"/>
      <bond id="b3" order="S" atomRefs2="a4 a3"/>
      <bond id="b23" order="S" atomRefs2="a11 a14"/>
      <bond id="b26" order="S" atomRefs2="a11 a7"/>
      <bond id="b5" order="S" atomRefs2="a5 a6"/>
      <bond id="b8" order="S" atomRefs2="a5 a8"/>
      <bond id="b2" order="D" atomRefs2="a3 a2"/>
      <bond id="b13" order="S" atomRefs2="a14 a15"/>
      <bond id="b12" order="S" atomRefs2="a14 a13"/>
      <bond id="b20" order="S" atomRefs2="a14 a21"/>
      <bond id="b7" order="D" atomRefs2="a7 a8"/>
      <bond id="b6" order="S" atomRefs2="a6 a1"/>
      <bond id="b9" order="D" atomRefs2="a6 a9"/>
      <bond id="b1" order="S" atomRefs2="a2 a1"/>
      <bond id="b10" order="S" atomRefs2="a2 a10"/>
      <bond id="b14" order="S" atomRefs2="a15 a16"/>
      <bond id="b11" order="S" atomRefs2="a13 a12"/>
      <bond id="b18" order="S" atomRefs2="a13 a19"/>
      <bond id="b16" order="S" atomRefs2="a13 a17"/>
      <bond id="b15" order="S" atomRefs2="a16 a12"/>
      <bond id="b21" order="S" atomRefs2="a16 a22"/>
      <bond id="b22" order="S" atomRefs2="a16 a23"/>
      <bond id="b17" order="S" atomRefs2="a12 a18"/>
      <bond id="b19" order="S" atomRefs2="a12 a20"/>
      <bond id="b24" order="S" atomRefs2="a22 a24"/>
    </bondArray>
  </molecule>
</cml>
```

# `@Kekule.load2d` / `@Kekule.load3d`

Both macros take the format as first parameter. The structure is either the
second parameter, as in `` @Kekule.load2d(smi,`CCO`) ``, or a code block that
has the macro in its first line, as in ```` ``` text @Kekule.load3d(mol) ````.

Wrap a parameter in backticks if it contains a comma or a parenthesis, as most
SMILES do.

## SMILES

`` @Kekule.load2d(smi,`CC(=O)Oc1ccccc1C(=O)O`) ``

@Kekule.load2d(smi,`CC(=O)Oc1ccccc1C(=O)O`)

`` @Kekule.load3d(smi,`CC(=O)Oc1ccccc1C(=O)O`) ``

@Kekule.load3d(smi,`CC(=O)Oc1ccccc1C(=O)O`)

## Molfile

``` text @Kekule.load3d(mol)
Picture 1                                                                       
  PPPPPPPP          3D                              

  6 12  0  0  0  0  0  0  0  0  0     
    0.0000    1.8079    1.8079 Cu  0  0  0  1
    3.6157    1.8079    1.8079 Cu  0  0  0  1
    1.8079    0.0000    1.8079 Cu  0  0  0  1
    1.8079    3.6157    1.8079 Cu  0  0  0  1
    1.8079    1.8079    0.0000 Cu  0  0  0  1
    1.8079    1.8079    3.6157 Cu  0  0  0  1
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
  1  6  1  0  0  0  0
  2  3  1  0  0  0  0
  2  4  1  0  0  0  0
  2  5  1  0  0  0  0
  2  6  1  0  0  0  0
  3  5  1  0  0  0  0
  3  6  1  0  0  0  0
  4  5  1  0  0  0  0
  4  6  1  0  0  0  0
M  END
```

# `@Kekule.eval2d` / `@Kekule.eval3d`

These macros make a code block editable: change the code and press the run
button to render it again. The parameter is the format.

``` text
CC(=O)Oc1ccccc1C(=O)O
```
@Kekule.eval2d(smi)

---

``` text
Picture 1                                                                       
  PPPPPPPP          3D                              

  6 12  0  0  0  0  0  0  0  0  0     
    0.0000    1.8079    1.8079 Cu  0  0  0  1
    3.6157    1.8079    1.8079 Cu  0  0  0  1
    1.8079    0.0000    1.8079 Cu  0  0  0  1
    1.8079    3.6157    1.8079 Cu  0  0  0  1
    1.8079    1.8079    0.0000 Cu  0  0  0  1
    1.8079    1.8079    3.6157 Cu  0  0  0  1
  1  3  1  0  0  0  0
  1  4  1  0  0  0  0
  1  5  1  0  0  0  0
  1  6  1  0  0  0  0
  2  3  1  0  0  0  0
  2  4  1  0  0  0  0
  2  5  1  0  0  0  0
  2  6  1  0  0  0  0
  3  5  1  0  0  0  0
  3  6  1  0  0  0  0
  4  5  1  0  0  0  0
  4  6  1  0  0  0  0
M  END
```
@Kekule.eval3d(mol)

# Loading Files with `@Kekule.load`

LiaScript has a special syntax for URLs: put an `@` in front of a Markdown link
to pass the URL to a macro. The format comes from the file extension.

`@[Kekule.load](data/example.xyz)`

@[Kekule.load](data/example.xyz)

## `@Kekule.load.2d`

`@Kekule.load.2d` shows the file as a 2D drawing:

`@[Kekule.load.2d](data/example.mol)`

@[Kekule.load.2d](data/example.mol)

# `@Kekule.editor`

`@Kekule.editor` adds a structure editor. Learners can draw molecules, load
and save files in many formats and look at the result in 3D.

@Kekule.editor

# `@Kekule.quiz`

`@Kekule.quiz(SMILES)` asks learners to draw a structure and checks it against
the SMILES of the solution. The structures are compared by their canonical
SMILES, so the drawing direction and the position on the canvas do not matter.
Stereo information (wedges, `@`, `/`, `\`) is not compared.

`@Kekule.quiz(CCO)`

Draw ethanol:

@Kekule.quiz(CCO)

# `@Kekule.periodicTable`

This macro adds a periodic table to the current slide. Pass `large` to show the
names of the elements, too.

## `@Kekule.periodicTable`

@Kekule.periodicTable

## `@Kekule.periodicTable(large)`

@Kekule.periodicTable(large)

# Implementation

All macros call `KekuleLia.view`, `KekuleLia.editor` or `KekuleLia.check`,
which are defined in [kekule-lia.js](kekule-lia.js). Data is passed in triple
backticks and escaped with `@'3`, so it may contain quotes, backticks, commas,
parentheses and backslashes. Only the name of a defined macro, such as
`@Kekule.load`, inside the data would be expanded.

``` html
script: https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js
        https://cdn.jsdelivr.net/npm/kekule@1.0.4/dist/kekule.min.js
        kekule-lia.js

link:   https://cdn.jsdelivr.net/npm/kekule@1.0.4/dist/themes/default/kekule.css

@Kekule.molecule2d: @Kekule._data(@uid,2D,cml,```@0```)

@Kekule.molecule3d: @Kekule._data(@uid,3D,cml,```@0```)

@Kekule.load2d: @Kekule._data(@uid,2D,@0,```@1```)

@Kekule.load3d: @Kekule._data(@uid,3D,@0,```@1```)

@Kekule.load: @Kekule._data(@uid,3D,url,```@0```)

@Kekule.load.2d: @Kekule._data(@uid,2D,url,```@0```)

@Kekule.eval2d: @Kekule._view(@uid,2D,@0,'@'input')

@Kekule.eval3d: @Kekule._view(@uid,3D,@0,'@'input')

@Kekule._data: @Kekule._view(@0,@1,@2,```'@'3'```)

@Kekule._view
<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100) // header scripts may still be loading
  const box = document.getElementById('kekule_@0')
  if (box && box.getAttribute('role') === 'alert') { // remove the error of the last run
    box.textContent = ''
    box.setAttribute('role', 'figure')
  }
  KekuleLia.view('kekule_@0', '@1', '@2', @3)
    .then(() => send.lia('LIA: stop'))
    .catch(e => {
      // the macro runs as a standalone script and below code blocks, where send.lia
      // takes its arguments in a different order, so show the error in its own element
      const box = document.getElementById('kekule_@0')
      delete box.kekule
      box.textContent = 'Kekule: ' + (e.message || e)
      box.setAttribute('role', 'alert')
      send.lia('LIA: stop')
    })
})()
"LIA: wait"
</script>

<div id="kekule_@0" role="figure" aria-label="@1 structure viewer"></div>
@end

@Kekule.editor: @Kekule._editor(@uid)

@Kekule._editor
<div id="kekule_@0" role="figure" aria-label="structure editor"></div>
<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100)
  KekuleLia.editor('kekule_@0')
})()
"LIA: stop"
</script>
@end

@Kekule.quiz: @Kekule._quiz(@uid,```@0```)

@Kekule._quiz
<div id="kekule_@0" role="figure" aria-label="structure editor"></div>
<script>
(function run() {
  if (!window.KekuleLia) return setTimeout(run, 100)
  KekuleLia.editor('kekule_@0', true)
})()
"LIA: stop"
</script>

[[!]]
<script>KekuleLia.check('kekule_@0', '@'1')</script>
@end
```
