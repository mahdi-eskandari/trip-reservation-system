"use client"
import NewsCard from '@/components/NewsCard'
import React, { useState } from 'react'
import { useEffect } from 'react'

export default function page() {
    const [articles, setArticles] = useState([])
    const [loading, setLoading] = useState(false)
    const [search, setSearch] = useState("")
      const [selectedCategory, setSelectedCategory] = useState("sports");


    const categories = [
  { title: "عمومی", value: "general" },
  { title: "اقتصادی", value: "business" },
  { title: "سرگرمی", value: "entertainment" },
  { title: "سلامت", value: "health" },
  { title: "علمی", value: "science" },
  { title: "ورزشی", value: "sports" },
  { title: "فناوری", value: "technology" }
];


    useEffect(() => {
        setLoading(true)
fetch(`https://newsapi.org/v2/top-headlines?country=us&category=${selectedCategory}&pageSize=10&apiKey=267b8df9c351454ea7a17b678c985eb2`)
.then((res) => res.json())
.then((data) => {
    setArticles(data.articles)
})
.catch((err) => {
    console.log(err)
})
.finally(() => {
            setLoading(false)
})}
, [])



    useEffect(() => {
        console.log(articles)
    }
    , [articles])


    const filtered = articles.filter((article) => 
    article.title?.toLowerCase().includes(search.toLowerCase())
    )
    console.log(filtered)




    const sorted = [...articles].sort(
  (a, b) =>
    new Date(b.publishedAt).getTime() -
    new Date(a.publishedAt).getTime()
);


  return (
    <div className='flex flex-wrap gap-8 flex-col items-center'>
        {loading ? 
        <p className='text-3xl mt-[200px]'>it's loading ...</p>
        : filtered.map((article, index) => (
        <NewsCard
          key={article.url || index}
          title={article.title}
          description={article.description}
          image={article.urlToImage}
          source={article.source?.name}
          publishedAt={article.publishedAt}
          url={article.url}
        />
      ))
      
      }
      <input type="search" className='w-[400px] border-solid border-gray-600 h-5' placeholder='search' onChange={(e) => setSearch(e.target.value)} />

    </div>
  )
}
