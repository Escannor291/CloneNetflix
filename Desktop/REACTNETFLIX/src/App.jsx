import './App.css'
import { useState, useEffect } from 'react'

function WebTitle(props) {
  const [title, setTitle] = useState(props.title);
  const description = props.description;
  
  const changeTitle = () => {
    setTitle("Disney+");
  };
  
  return (
    <>
      <h1 style={{color: 'crimson'}}>{title}</h1>
      <p style={{color: 'white'}}>{description}</p>
      <button onClick={changeTitle} style={{backgroundColor: 'white', color: 'black', padding: '8px 16px', border: 'none', borderRadius: '4px'}}>Ganti judul</button>
    </>
  );
}

function Article(props) {
  const [articletitle, setArticleTitle] = useState(props.articletitle);
  const content = props.content;

  function changeArticleTitle() {
    setArticleTitle("Ini judul artikel yang baru");
    
  }
  return (
    <article>
      <h2 style={{color: 'orange'}}>{articletitle}</h2>
      <p style={{color: 'white'}}>{content}</p>
      <button onClick={changeArticleTitle} style={{backgroundColor: 'white', color: 'black', padding: '8px 16px', border: 'none', borderRadius: '4px'}}>Ganti judul artikel</button>
    </article>
  );
}


function App() {
  return (
      <main>
        <WebTitle title="Anjiang" description="Ini deskripsi" />
        <Article articletitle="Judul Artikel" content="Ini adalah isi dari artikel tersebut." />
      </main>
  );
}

export default App