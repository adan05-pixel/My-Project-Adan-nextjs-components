import Header from '../components/Header';
import ProfileCard from '../components/ProfileCard';
import SkillsList from '../components/SkillsList';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <div className="container">
      <Header />
      <ProfileCard />
      <SkillsList />
      <Footer />
    </div>
  );
}

