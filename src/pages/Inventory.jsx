import PageTitle from '../components/PageTitle';
import Layout from '../components/Layout';
import '../styles/inventory.css';

export default function Inventory() {
  return (
    <Layout>
      <PageTitle title="Bryan Melara's Bombastic Mouse | ITIS 3135 | Inventory" />
      <main>
        <h2>Build a Book Inventory App</h2>
        <h1>Book Inventory</h1>

        <table>
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Category</th>
              <th>Status</th>
              <th>Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr className="to-read">
              <td>The Bombastic Mouse Manifesto</td>
              <td>B. M. Squeaks</td>
              <td>Identity</td>
              <td><span className="status">To Read</span></td>
              <td><span className="rate"><span></span><span></span><span></span></span></td>
            </tr>
            <tr className="in-progress">
              <td>Whiskers in the Spotlight</td>
              <td>Velvet Paws</td>
              <td>Story</td>
              <td><span className="status">In Progress</span></td>
              <td><span className="rate"><span></span><span></span><span></span></span></td>
            </tr>
            <tr className="read">
              <td>Mic Drop Methods</td>
              <td>Echo Paws</td>
              <td>Performance</td>
              <td><span className="status">Read</span></td>
              <td><span className="rate one"><span></span><span></span><span></span></span></td>
            </tr>
            <tr className="read">
              <td>The Tiny Titan Playbook</td>
              <td>Cheddar Noir</td>
              <td>Confidence</td>
              <td><span className="status">Read</span></td>
              <td><span className="rate two"><span></span><span></span><span></span></span></td>
            </tr>
            <tr className="read">
              <td>Spotlight Sprints</td>
              <td>Velvet Whiskers</td>
              <td>Momentum</td>
              <td><span className="status">Read</span></td>
              <td><span className="rate three"><span></span><span></span><span></span></span></td>
            </tr>
          </tbody>
        </table>
      </main>
    </Layout>
  );
}
