// Shared code of the LiaScript Kekule.js template, used by the macros in README.md
window.KekuleLia = (() => {
  let ob
  // OpenBabel (~8 MB wasm) adds SMILES, XYZ, PDB, CIF, MOL2, ... and coordinate generation, so load it only when needed
  const openBabel = () => ob = ob || new Promise((resolve, reject) =>
    Kekule.OpenBabel.enable(err => err ? reject(err) : resolve()))

  // Kekule throws on unknown formats given by name, and returns null on unknown file extensions
  async function read(load) {
    try { const mol = load(); if (mol) return mol } catch (e) { if (Kekule.OpenBabel.isModuleReady()) throw e }
    await openBabel()
    return load()
  }

  // true if all atoms share one point, i.e. there are no usable coordinates for this dimension
  function flat(mol, dim) {
    const key = i => JSON.stringify(mol.getNodeAt(i)['getCoord' + dim]() || {})
    for (let i = 1; i < mol.getNodeCount(); i++) if (key(i) !== key(0)) return false
    return mol.getNodeCount() > 1
  }

  async function prepare(mol, dim) {
    if (!mol) throw new Error('no structure found')
    // 2D can borrow existing 3D coordinates, 3D from 2D would be flat
    if (!mol.getNodeCount || !flat(mol, dim) || (dim === '2D' && !flat(mol, '3D'))) return mol
    await openBabel()
    return Kekule.OpenBabel.StructUtils['generate' + dim + 'Structure'](mol, {})
  }

  async function view(id, dim, format, data) {
    let load = () => Kekule.IO.loadFormatData(data, format)
    if (format === 'url') {
      const response = await fetch(data)
      if (!response.ok) throw new Error(response.status + ' ' + response.statusText + ': ' + data)
      const text = await response.text()
      load = () => Kekule.IO.loadTypedData(text, null, data)
    }
    const mol = await prepare(await read(load), dim)
    const el = document.getElementById(id)
    if (!el.kekule) {
      el.kekule = new Kekule.ChemWidget.Viewer(document)
      el.kekule.setRenderType(Kekule.Render.RendererType['R' + dim])
      el.kekule.setEnableToolbar(true)
      if (dim === '3D') {
        el.kekule.setAutofit(true)
        el.kekule.setDimension('100%', '400px')
      } else {
        // autofit measures before LiaScript's layout is done and crops 2D drawings, so use the natural size
        el.kekule.setAutoSize(true)
        el.kekule.setZoom(1.5)
        el.style.textAlign = 'center'
      }
      el.kekule.appendToElem(el)
    }
    el.kekule.setChemObj(mol)
  }

  function editor(id, quiz) {
    const el = document.getElementById(id)
    el.kekule = new Kekule.Editor.Composer(document)
    el.kekule.setDimension('100%', '450px')
    el.kekule.appendToElem(el)
    // arrow keys move the selection in the editor, they must not switch slides
    el.addEventListener('keydown', e => {
      if (e.key.startsWith('Arrow') && !e.target.closest('input, textarea, select, [contenteditable]')) e.preventDefault()
    })
    if (quiz) openBabel().catch(console.error) // check() must answer synchronously and needs the SMILES reader
  }

  function check(id, smiles) {
    const el = document.getElementById(id)
    if (!el || !el.kekule || !Kekule.OpenBabel.isModuleReady()) return false
    try {
      const canonical = obj => Kekule.IO.saveFormatData(obj, 'smi')
      return canonical(el.kekule.getChemObj()) === canonical(Kekule.IO.loadFormatData(smiles, 'smi'))
    } catch (e) {
      return false
    }
  }

  return { view, editor, check, openBabel }
})()
