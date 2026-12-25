// Edit this file, then refresh index.html. No build is needed for profile changes.
const profile = {
  name: 'Yibin Wang',
  chineseName: '王逸彬',
  nickname: '爱作死的闪闪君',
  misc: {
    zhihu: 'https://www.zhihu.com/people/wang-yi-bin-83-27',
    body: String.raw``
  },
  institution: 'Beijing International Center for Mathematical Research (BICMR)',
  institutionUrl: 'https://bicmr.pku.edu.cn/',
  university: 'Peking University',
  role: 'PhD student',
  advisor: 'Prof. Ruochuan Liu',
  advisorUrl: 'https://faculty.bicmr.pku.edu.cn/~ruochuan/',
  bio: [
    'My main interests are the **Langlands program**, especially its categorification, and **p-adic Hodge theory**.',
    'More recently, I’ve become interested in the geometry of **Shimura varieties**.'
  ],
  email: '2601110027@stu.pku.edu.cn',
  // The illustrated avatar and cover are independent of the personal gallery.
  avatar: 'assets/winter.jpg',
  cover: 'assets/blue.jpg',
  // The first photo opens by default. The portrait frame fits each image without cropping.
  photos: [
    { src: 'assets/portrait.jpg', alt: 'Outdoor portrait in the afternoon sun' },
    { src: 'assets/street.jpg', alt: 'On a pedestrian street' }
  ],
  // The public PDF is built with ../build_cv.py. Set cv to '' for the printable HTML view.
  cv: 'assets/Yibin_Wang_CV.pdf',
  // This list supplies (Pre)publications, the HTML CV and site search.
  // Order by anticipated posting date, newest first. List collaborators only in coauthors.
  // Add an arXiv id to change "In progress" to "Preprint".
  // After publication, set status to the journal citation and keep the arXiv id.
  papers: [
    {
      id: 'level-lowering',
      title: 'Level lowering: a Mazur principle for Shimura varieties of abelian type',
      workingTitle: true,
    },
    {
      id: 'level-raising',
      title: 'Arithmetic level raising theorem for Shimura varieties of abelian type mod p',
      coauthors: ['Zijie Tao'],
      draft: true,
      abstract: String.raw`We prove an arithmetic level raising theorem for Shimura varieties of abelian type with hyperspecial level at $p$, including nonproper varieties. Suppose the special fiber has dimension $2d$ and its basic locus $Z$ has dimension $d$. Under explicit hypotheses, the level raising map from $\mathrm{CH}^1(Z,1;\overline{\mathbb{F}}_\ell)$ surjects onto the direct sum of the Galois cohomology groups indexed by the relevant spherical Hecke characters at this fixed level.

For each contributing root, we use one of three criteria involving adjacent weights, changes of signature, or Frobenius eigenvalues. For adjoint groups, no additional condition on Galois constituents is needed if the totally real field attached to each relevant simple factor has degree at least four over $\mathbb{Q}$.

We initially worked on this problem independently. In this joint work, we extend the main theorem of [Tao II](https://arxiv.org/abs/2612.13891) from certain even-dimensional unitary Shimura varieties to the cases of abelian type described above.`
    },
    {
      id: 'gerbes',
      title: 'G-gerbes on perfectoid spaces',
      coauthors: ['Xiaohuan Long', 'Xiangdong Wu', 'Ru Yi'],
      supervisor: 'Prof. Ning Guo',
      supervisorUrl: 'https://ningguomath.com/',
      arxiv: '2511.15126',
      abstract: String.raw`Let $X$ be a perfectoid space over a complete non-archimedean extension $K$ of $\mathbb{Q}_p$, and let $G$ be a rigid group over $K$. We prove that the $2$-categories of $G$-gerbes on the étale and $v$-sites of $X$ are equivalent. This extends Heuer’s comparison for $G$-torsors to gerbes.`
    }
  ],
  // Seminar details, talks and reading lists live in content/seminars.js.
  // Videos open off site. Use pdf for course notes and chapters for links into the PDF.
  lectures: [
    {
      id: 'honor-algebra-i-2026',
      term: 'Fall 2026',
      title: 'Honor Algebra I Tutorials',
      series: 'Fall semester · 2026–2027',
      url: 'https://www.bilibili.com/video/BV1T6eA6GE8n/',
      videoLabel: 'Watch on Bilibili',
      pdf: 'assets/honor-algebra-i-tutorials-fall-2026.pdf',
      pages: 103,
      chapters: [
        { date: 'Sep 10', title: 'Examples of classical groups', page: 4 },
        { date: 'Sep 24', title: 'Decompositions of algebraic groups', page: 12 },
        { date: 'Oct 8', title: 'Representation theory of the symmetric group', page: 46 },
        { date: 'Oct 22', title: 'Category theory', page: 59 },
        { date: 'Nov 5', title: 'Commutative algebra', page: 66 },
        { date: 'Nov 19', title: 'Functors of points, sheaves and stacks', page: 71 },
        { date: 'Dec 3', title: 'The étale site of a point and Hilbert 90', page: 77 },
        { date: 'Dec 17', title: 'Galois theory and number theory', page: 80 },
        { title: 'Selected topics', page: 88 }
      ]
    },
    {
      id: 'competition-number-theory-2025',
      term: 'February 2025',
      includeInCV: false,
      title: 'Number Theory for Math Competitions',
      url: 'https://www.bilibili.com/video/BV1VkNyeDEXk/',
      videoLabel: 'Watch on Bilibili',
      topics: [
        'Elementary number theory (quadratic forms and class groups)',
        'Multiplicative orders and primitive roots of unity in competition problems'
      ]
    },
    {
      sample: true,
      title: 'The geometry of linear equations',
      series: 'Gilbert Strang · MIT OpenCourseWare',
      description: 'Three ways to look at a linear system, using rows, columns, and matrices.',
      url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-1-the-geometry-of-linear-equations/'
    },
    {
      sample: true,
      title: 'Elimination with matrices',
      series: 'Gilbert Strang · MIT OpenCourseWare',
      description: 'How matrix multiplication captures the steps in Gaussian elimination.',
      url: 'https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-2-elimination-with-matrices/'
    }
  ]
}
