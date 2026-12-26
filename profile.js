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
  // Videos open off site. Full handouts and individual HTML readings are separate resources.
  lectures: [
    {
      id: 'honor-algebra-i-2026',
      term: 'Fall 2026',
      title: 'Honor Algebra I Tutorials',
      series: 'Fall semester · 2026–2027',
      url: 'https://www.bilibili.com/video/BV1T6eA6GE8n/',
      videoLabel: 'Watch on Bilibili',
      pdf: 'assets/honor-algebra-i-tutorials-fall-2026.pdf',
      pages: 111,
      chapters: honorTutorials,
      university: 'Peking University',
      solutionsBy: 'Haoren Zhu',
      entryYear: '2025',
      homework: [{
        title: 'Homework 1',
        subject: 'Groups and homomorphisms',
        page: 'notes/honor-algebra-i/homework-1/index.html',
        count: 59,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2023fall/Homework1.pdf'
      }, {
        title: 'Homework 2',
        subject: 'Direct products, group actions and abelian groups',
        page: 'notes/honor-algebra-i/homework-2/index.html',
        count: 68,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2023fall/Homework2.pdf'
      }, {
        title: 'Homework 3',
        subject: 'Sylow theory, solvable groups and representations',
        page: 'notes/honor-algebra-i/homework-3/index.html',
        count: 62,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Homework3.pdf'
      }, {
        title: 'Homework 4',
        subject: 'Characters, representations and rings',
        page: 'notes/honor-algebra-i/homework-4/index.html',
        count: 61,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Homework4.pdf'
      }, {
        title: 'Homework 5',
        subject: 'Factorization, ideals and modules',
        page: 'notes/honor-algebra-i/homework-5/index.html',
        count: 76,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Homework5.pdf'
      }, {
        title: 'Homework 6',
        subject: 'Field extensions, separability and finite fields',
        page: 'notes/honor-algebra-i/homework-6/index.html',
        count: 58,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Homework6.pdf'
      }, {
        title: 'Homework 7',
        subject: 'Galois theory and cyclotomic fields',
        page: 'notes/honor-algebra-i/homework-7/index.html',
        count: 63,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Homework7.pdf'
      }],
      exams: [{
        title: 'Practice final',
        subject: 'Fall 2021',
        page: 'notes/honor-algebra-i/practice-final-2021/index.html',
        count: 10,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Final-exercise-2021.pdf'
      }, {
        title: 'Alternative final',
        subject: 'Fall 2022 · Version B',
        page: 'notes/honor-algebra-i/alternative-final-2022/index.html',
        count: 18,
        pdf: 'https://faculty.bicmr.pku.edu.cn/~lxiao/2022fall/Final-exam-alternative.pdf'
      }, {
        title: 'Midterm exam',
        subject: 'Fall 2025',
        page: 'notes/honor-algebra-i/midterm-2025/index.html',
        count: 8,
        pdf: 'assets/honor-algebra-i-midterm-2025.pdf'
      }, {
        title: 'Final exam',
        subject: 'Fall 2025',
        page: 'notes/honor-algebra-i/final-2025/index.html',
        count: 8,
        pdf: 'assets/honor-algebra-i-final-2025.pdf'
      }]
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
