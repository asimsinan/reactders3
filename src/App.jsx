import './App.css'
import Liste from './Liste'
import Arama from './Arama'
import React from 'react'
function App() {
  const [aramaMetni, setAramaMetni] = React.useState(localStorage.getItem("aranan") || "React");
  const yaziListesi = [
    {
      "id": 1,
      "baslik": "Reacta Giriş",
      "yazar": "Mehmet",
      "yorum_sayisi": 5,
      "puan": 4
    },
    {
      "id": 2,
      "baslik": "Web Teknolojileri",
      "yazar": "Sinan",
      "yorum_sayisi": 1,
      "puan": 5
    },
    {
      "id": 3,
      "baslik": "JavaScript Temelleri",
      "yazar": "Ayşe",
      "yorum_sayisi": 54,
      "puan": 3
    }
  ];
  const arananYazilar = yaziListesi.filter((yazi) => {
    return yazi.baslik.toLowerCase().includes(aramaMetni.toLowerCase());
  })


  function handleSearch(event) {
    setAramaMetni(event.target.value);
    localStorage.setItem("aranan", event.target.value);
  }

  function karsila(selamlama, baslik) {
    return selamlama + " " + baslik;
  }

  React.useEffect(() => {
    localStorage.setItem("aranan", aramaMetni); 
  }, [aramaMetni]);

  return (
    <>

      <h1>{karsila("Selam", "React")}</h1>
      <Arama aramaMetni={aramaMetni} onSearch={handleSearch} />
      <hr />
      <Liste yazilar={arananYazilar} />

    </>
  )
}

export default App
