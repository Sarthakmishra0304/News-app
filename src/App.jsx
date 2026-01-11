import { useEffect, useState} from 'react'
import './App.css'
import News from './News';
function App() {
  let [articles,setArticles] = useState([]);
  let [category,setCategory] = useState("india");

  useEffect(() => {
    fetch(`https://newsapi.org/v2/everything?q=${category}&from=2026-01-07&apiKey=63f039ca11fc4f0b8741bfd19964515f`)
    .then((response)=>response.json())
    .then((news)=>{
     setArticles (news.articles)
    })
      .catch((err) => {
        console.log(err)
      })
  }, [category])


  return (
    <div className="App">
      <header className='header'>
        <h1>India Times</h1>
        <input type='text' onChange={(event)=>{
          if(event.target.value!==""){
           setCategory(event.target.value); 
          } else {
            setCategory("india")
          }
        }} placeholder='Search News' />
      </header>
      <section className='news-articles'>
        {
articles.length!==0?

          articles.map((article, index) => {
  return <News key={index} articles={article} />
})

          :
          <h3>No news Found For Searched Text</h3>
        }
      </section>
      
    </div>
  )
}

export default App
