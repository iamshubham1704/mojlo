import Banner from '../components/Banner';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Workspace from '../components/Workspace';

export default function Page() {
  return (
    <>
      <Banner />
      <Header />
      <main className="main">
        <Sidebar />
        <Workspace />
      </main>
    </>
  );
}
