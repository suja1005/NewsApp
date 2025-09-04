import { useEffect, useState } from 'react'
import { Badge } from 'react-bootstrap'
import NewsList from './NewsList';

const News = ({categories}) => {
    const[articles,setarticles]=useState([]);

    useEffect(() =>{
        let url=`https://newsapi.org/v2/top-headlines?country=india&category=${categories}&apiKey=${process.env.REACT_APP_API_KEY}`;//process.env is for get dynamic url from the mentioned file that is REACT_APP_API_KEY 
        fetch(url)//js to request url
        .then(response => response.json()) //To convert  the data from url to json format
        .then(data => setarticles(data.articles)) //data.article means we store the data in the articles [{1},{2},{3}] it will store in this format in article
        .then(err => console.error("Error in Fetching:",err))
      },[categories])
  return (
    <div>
      <h2 className='text-center mt-3'>Latest <Badge bg='success'>News</Badge></h2>
      {/* Map function to pass all my datas in an array */}
      {articles.map((news , index) =>{
        return <NewsList key={index} 
        title={news.title} //news.title this title is article's title we store that in a variable title
        description={news.description}
        src={news.urlToImage}
        url={news.url}
        />
      }
      )}
    </div>
  )
}

export default News
