import PageTitle from '../components/PageTitle';
import Layout from '../components/Layout';
import '../styles/cards.css';

export default function Cards() {
  const cardData = [
    { leftRank: 'BM', suit: '♠', big: 'BOLD', tag: 'mouse', tiny: 'No whispering allowed', red: false },
    { leftRank: 'BR', suit: '♥', big: 'BRAVE', tag: 'fella', tiny: 'Tiny body. Steel spine', red: true },
    { leftRank: 'EN', suit: '♣', big: 'ENCORE', tag: 'Louder', tiny: 'One more time', red: false },
  ];

  return (
    <Layout>
      <PageTitle title="Bryan Melara's Bombastic Mouse | ITIS 3135 | Cards" />
      <main id="playing-cards">
        <h2>Playing Cards</h2>
        <section className="content-panel">
          {cardData.map((card) => (
            <div className="card" key={card.big}>
              <div className="left">
                <p className={`rank${card.red ? ' red' : ''}`}>{card.leftRank}</p>
                <p className={`suit${card.red ? ' red' : ''}`}>{card.suit}</p>
              </div>
              <div className="middle">
                <p className={`big${card.red ? ' red' : ''}`}>{card.big}</p>
                <p className="tag">{card.tag}</p>
                <p className="tiny">{card.tiny}</p>
              </div>
              <div className="right">
                <p className={`rank${card.red ? ' red' : ''}`}>{card.leftRank}</p>
                <p className={`suit${card.red ? ' red' : ''}`}>{card.suit}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </Layout>
  );
}
