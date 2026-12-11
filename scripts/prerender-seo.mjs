import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const dist = join(process.cwd(), 'dist');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const site = 'https://echotechai.in';

const pages = [
  { path: '/', title: 'EchoTech — Human-Centric Technology Company', description: 'EchoTech researches, designs, and develops human-centric technologies and innovative products that empower people, enhance human capabilities, and simplify complex challenges.', heading: 'A human-centric technology company.', intro: 'EchoTech researches, designs, and develops technologies that empower individuals, enhance human capabilities, and simplify complex challenges. Our philosophy is that technology should empower humanity, not diminish human agency.', links: [['/products','Explore EchoNote'],['/explore','About EchoTech'],['/how-it-works','How EchoTech works']] },
  { path: '/products', title: 'EchoNote — Project Management Platform | EchoTech', description: 'Discover EchoNote, EchoTech’s project management platform for planning projects, managing tasks and dependencies, collaborating, and tracking progress.', heading: 'Work with clarity. Move projects forward.', intro: 'EchoNote is EchoTech’s active project management platform. It is designed to help teams plan projects, manage tasks and dependencies, collaborate, track progress, and improve work visibility. Meeting intelligence supports project workflows rather than defining the product.', links: [['https://echonote-25.vercel.app/','Visit EchoNote'],['/contact','Contact EchoTech']] },
  { path: '/how-it-works', title: 'How EchoTech Works — Research Before Development', description: 'Explore EchoTech’s approach to defining problems, reviewing evidence, testing assumptions, assessing feasibility, and making product decisions.', heading: 'Research before development.', intro: 'EchoTech moves from questions to evidence, from evidence to product decisions, and from real use to continuous learning. Not every idea needs to become a product.', links: [['/philosophy','Our philosophy'],['/explore','About EchoTech']] },
  { path: '/philosophy', title: 'EchoTech Philosophy — Human-Centric Technology', description: 'Learn the principles behind EchoTech: human agency, control, transparency, responsible intelligence, accessibility, and meaningful advancement.', heading: 'Technology should empower humanity.', intro: 'EchoTech’s philosophy is to build technology that strengthens human agency. Our commitments are Human Control and Human Advancement, supported by transparency, responsible intelligence, accessibility, and meaningful outcomes.', links: [['/explore','Our mission'],['/how-it-works','Our approach']] },
  { path: '/engineering', title: 'EchoTech Engineering — Research and Intelligent Systems', description: 'Explore engineering research and technical foundations behind EchoTech’s work in intelligent software and human-centric technology.', heading: 'Engineering with human outcomes in mind.', intro: 'EchoTech investigates technical approaches to building useful, reliable, and human-centric software. Research and engineering information should be interpreted in the context of the company’s stated product and development scope.', links: [['/how-it-works','Research approach'],['/philosophy','Company philosophy']] },
  { path: '/insights', title: 'EchoTech Insights — AI, Technology and Human Capability', description: 'Read EchoTech perspectives on artificial intelligence, human capability, cognitive load, and the future of intelligent systems.', heading: 'Insights from EchoTech.', intro: 'Explore published perspectives on human-centric technology, artificial intelligence, cognitive load, and the relationship between people and intelligent systems.', links: [['/philosophy','Our philosophy'],['/contact','Contact']] },
  { path: '/explore', title: 'About EchoTech — Mission, Vision and Human-Centric Technology', description: 'Learn about EchoTech’s mission, vision, commitments, and human-centric approach to research and product development.', heading: 'A human-centric technology company.', intro: 'EchoTech’s mission is to research, design, and develop human-centric technologies and innovative products that empower individuals, enhance human capabilities, simplify complex challenges, and contribute to meaningful human advancement.', links: [['/products','Current product: EchoNote'],['/philosophy','Our philosophy']] },
  { path: '/contact', title: 'Contact EchoTech — Product and Partnership Inquiries', description: 'Contact EchoTech for general inquiries, product conversations, enterprise discussions, partnerships, and collaborations.', heading: 'Get in touch with EchoTech.', intro: 'For general inquiries, product conversations, enterprise discussions, partnerships, or collaborations, contact EchoTech by email.', links: [['mailto:riya@echotechai.in','riya@echotechai.in']] },
  { path: '/privacy', title: 'Privacy Policy | EchoTech', description: 'Read the EchoTech privacy policy and information about data collection, use, retention, security, and user rights.', heading: 'Privacy policy.', intro: 'This page explains EchoTech’s privacy practices and the information relevant to use of its website and services. Refer to the full policy below for details.', links: [['/contact','Contact EchoTech']] },
  { path: '/security', title: 'Security | EchoTech', description: 'Read about EchoTech’s security principles, account protection, data protection, infrastructure, and vulnerability reporting.', heading: 'Security at EchoTech.', intro: 'EchoTech describes its security principles and practices on this page. Review the full information for account and access security, data protection, infrastructure, and reporting.', links: [['/contact','Report a security concern']] },
  { path: '/terms', title: 'Terms of Service | EchoTech', description: 'Read the terms governing access to and use of the EchoTech website and services.', heading: 'Terms of service.', intro: 'These terms describe conditions for accessing and using the EchoTech website and services. Review the complete terms before using applicable services.', links: [['/contact','Contact EchoTech']] }
];

const escapeHtml = (value) => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
for (const page of pages) {
  const canonical = site + page.path;
  const url = canonical;
  const crumbs = page.path === '/' ? [] : page.path.split('/').filter(Boolean).map((part, index, all) => ({
    '@type': 'ListItem', position: index + 1, name: part.replaceAll('-', ' ').replace(/\b\w/g, c => c.toUpperCase()), item: site + '/' + all.slice(0, index + 1).join('/')
  }));
  const graph = [
    { '@type': 'Organization', '@id': site + '/#organization', name: 'EchoTech', url: site + '/', logo: site + '/assets/echotech-icon.png', description: 'A human-centric technology company researching, designing, and developing technologies that empower people and strengthen human agency.', email: 'riya@echotechai.in', slogan: 'Technology should empower humanity, not diminish human agency.' },
    { '@type': 'WebSite', '@id': site + '/#website', url: site + '/', name: 'EchoTech', inLanguage: 'en', publisher: { '@id': site + '/#organization' } },
    { '@type': 'WebPage', '@id': url + '#webpage', url, name: page.title, description: page.description, inLanguage: 'en', isPartOf: { '@id': site + '/#website' }, about: { '@id': site + '/#organization' } }
  ];
  if (crumbs.length) graph.push({ '@type': 'BreadcrumbList', itemListElement: crumbs });
  if (page.path === '/products') graph.push({ '@type': 'SoftwareApplication', '@id': site + '/products#echonote', name: 'EchoNote', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', description: 'A project management platform designed to help teams plan projects, manage tasks and dependencies, collaborate, track progress, and improve work visibility.', publisher: { '@id': site + '/#organization' }, url: 'https://echonote-25.vercel.app/' });
  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<','\\u003c');
  const meta = [
    ['name','description',page.description],
    ['name','robots','index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'],
    ['property','og:type','website'], ['property','og:site_name','EchoTech'], ['property','og:title',page.title],
    ['property','og:description',page.description], ['property','og:url',canonical], ['property','og:image',site + '/assets/echotech-icon.png'],
    ['name','twitter:card','summary'], ['name','twitter:title',page.title], ['name','twitter:description',page.description], ['name','twitter:image',site + '/assets/echotech-icon.png']
  ].map(([attr,key,value]) => '<meta ' + attr + '="' + escapeHtml(key) + '" content="' + escapeHtml(value) + '" />').join('\n    ');
  const head = '<title>' + escapeHtml(page.title) + '</title>\n    ' + meta + '\n    <link rel="canonical" href="' + canonical + '" />\n    <script type="application/ld+json">' + jsonLd + '</script>';
  const content = '<main id="prerendered-content"><header><h1>' + escapeHtml(page.heading) + '</h1><p>' + escapeHtml(page.intro) + '</p></header><nav aria-label="Related pages"><ul>' + page.links.map(([href,label]) => '<li><a href="' + escapeHtml(href) + '">' + escapeHtml(label) + '</a></li>').join('') + '</ul></nav><p><a href="/">EchoTech home</a></p></main>';
  let html = template.replace(/<title>[\s\S]*?<\/title>/i, head);
  html = html.replace('<div id="root"></div>', '<div id="root">' + content + '</div>');
  const outDir = join(dist, page.path.replace(/^\//,''));
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, 'index.html'), html);
}
console.log('Generated SEO-friendly static route documents:', pages.length);
