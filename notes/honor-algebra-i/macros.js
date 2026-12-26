// Commands used by the algebra handout, following its intro.tex.
const noteMacros = {
  '\\mrm': '\\mathrm', '\\ad': '\\mathrm{ad}',
  '\\rmU': '\\mathrm{U}', '\\rmO': '\\mathrm{O}',
  '\\R': '\\mathbb{R}', '\\C': '\\mathbb{C}'
}
for (const key of ['C','G','P','R','Z']) noteMacros['\\BB'+key]='\\mathbb{'+key+'}'
for (const op of ['GL','SL','SO','SU','Sp']) noteMacros['\\rm'+op]='\\operatorname{'+op+'}'
for (const op of ['tr','id','Hom','Lie','Ad','diag','Cl','Frob','Gal','Ind','disc'])
  noteMacros['\\'+op]='\\operatorname{'+op+'}'
