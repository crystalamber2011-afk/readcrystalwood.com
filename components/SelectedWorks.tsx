import BookCover from './BookCover';

const works = [
  {
    title: 'Dusk Walker',
    subtitle: 'Fantasy Romance published by Storyteller\'s Forge',
    cover: '/images/duskwalker_cover.jpeg',
    href: 'https://www.amazon.com/Dusk-Walker-Chronicles-Crossing-Crystal-ebook/dp/B0G4F7G9JZ?ref_=ast_author_mpb',
  },
  {
    title: 'Hearts of the Fallen',
    subtitle: 'Fantasy Romance (Self-Published)',
    cover: '/images/hearts_of_the_fallen_cover.jpg',
    href: 'https://www.amazon.com/Hearts-Fallen-Crystal-Wood-ebook/dp/B096BMYB9L?ref_=ast_author_dp&th=1&psc=1',
  },
  {
    title: 'Quest Issue 1',
    subtitle: 'Fantasy Romance Adventure Comic Series (Co-Written with Jonathan Luna, Image Comics)',
    cover: '/images/quest_cover_1.jpg',
    href: 'https://www.amazon.com/gp/product/B0CC3P277N?ref_=dbs_m_cmx_rwt_calw_tkin_0&storeType=ebooks',
  },
  {
    title: 'Quest Issue 2',
    subtitle: 'Fantasy Romance Adventure Comic Series (Co-Written with Jonathan Luna, Image Comics)',
    cover: '/images/quest_cover_2.jpg',
    href: 'https://www.amazon.com/Quest-2-Jonathan-Luna-ebook/dp/B0CGKP7CZM?ref_=saga_dp_bnx_dsk_dp',
  },
  {
    title: 'Quest Issue 3',
    subtitle: 'Fantasy Romance Adventure Comic Series (Co-Written with Jonathan Luna, Image Comics)',
    cover: '/images/quest_cover_3.jpg',
    href: 'https://www.amazon.com/Quest-3-Jonathan-Luna-ebook/dp/B0CJSRX5NV?ref_=saga_dp_bnx_dsk_dp',
  },
  {
    title: 'Quest Issue 4',
    subtitle: 'Fantasy Romance Adventure Comic Series (Co-Written with Jonathan Luna, Image Comics)',
    cover: '/images/quest_cover_4.jpg',
    href: 'https://www.amazon.com/gp/product/B0CLZ148PH?ref_=dbs_m_cmx_rwt_calw_tkin_3&storeType=ebooks',
  },
  {
    title: 'Quest Issue 5',
    subtitle: 'Fantasy Romance Adventure Comic Series (Co-Written with Jonathan Luna, Image Comics)',
    cover: '/images/quest_cover_5.jpg',
    href: 'https://www.amazon.com/Quest-5-Jonathan-Luna-ebook/dp/B0CQLLNM7G',
  },
];

export default function SelectedWorks() {
  return (
    <section id="works" className="bg-gradient-to-b from-steel-blue/5 to-orchid/5 py-16 md:py-24" aria-labelledby="works-heading">
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="works-heading" className="mb-12 font-serif text-3xl font-semibold text-phantom-violet">
          Selected Publications
        </h2>
        <div className="space-y-16">
          {works.map((work) => (
            <div key={work.title} className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-8">
              <div className=" shrink-0">
                <BookCover src={work.cover} alt={work.title} href={work.href} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-phantom-violet">{work.title}</h3>
                <p className="mt-1 text-sm text-blueberry">{work.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
