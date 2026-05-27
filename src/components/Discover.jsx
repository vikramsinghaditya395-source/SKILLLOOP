import React, { useState, useEffect } from 'react';
import { Newspaper, ChevronLeft, Star, Loader2 } from 'lucide-react';

const Discover = () => {
  const [selectedNews, setSelectedNews] = useState(null);
  const [newsData, setNewsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLiveNews = async () => {
      try {
        // Fetch from multiple sources to ensure 10-20 items
        const [tcRes, vergeRes] = await Promise.all([
          fetch('https://api.rss2json.com/v1/api.json?rss_url=https://techcrunch.com/feed/'),
          fetch('https://api.rss2json.com/v1/api.json?rss_url=https://www.theverge.com/rss/index.xml')
        ]);
        
        const tcData = await tcRes.json();
        const vergeData = await vergeRes.json();
        
        const mappedTcNews = (tcData.items || []).map(item => ({ ...item, publisher: 'TechCrunch' }));
        const mappedVergeNews = (vergeData.items || []).map(item => ({ ...item, publisher: 'The Verge' }));
        
        let combinedItems = [...mappedTcNews, ...mappedVergeNews];
        
        // Sort by publication date (newest first)
        combinedItems.sort((a, b) => new Date(b.pubDate) - new Date(a.pubDate));
        
        const mappedNews = combinedItems.map((item, index) => {
          // Strip HTML from description for a clean summary
          const cleanSummary = item.description ? item.description.replace(/<[^>]+>/g, '') : '';
          return {
            id: index,
            title: item.title,
            summary: cleanSummary.length > 120 ? cleanSummary.substring(0, 120) + '...' : cleanSummary,
            fullText: item.content || item.description, // Includes HTML
            source: item.publisher || "Tech News",
            time: new Date(item.pubDate).toLocaleString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric', 
              hour: '2-digit', 
              minute: '2-digit' 
            }),
            rating: 0
          };
        });
        
        setNewsData(mappedNews);
      } catch (error) {
        console.error("Error fetching news:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLiveNews();
  }, []);

  const handleRate = (id, rating) => {
    setNewsData(prev => 
      prev.map(item => item.id === id ? { ...item, rating } : item)
    );
    if (selectedNews && selectedNews.id === id) {
      setSelectedNews(prev => ({ ...prev, rating }));
    }
  };

  const getImpactAnalysis = (title, summary) => {
    const text = (title + " " + summary).toLowerCase();
    if (text.includes("ai") || text.includes("artificial intelligence") || text.includes("chatgpt") || text.includes("model")) {
      return "Accelerates automation and redefines productivity. This trend disrupts traditional job markets while creating massive new opportunities in machine learning and data infrastructure.";
    }
    if (text.includes("security") || text.includes("hack") || text.includes("malware") || text.includes("cyber") || text.includes("breach")) {
      return "Highlights critical vulnerabilities in our digital infrastructure. It serves as a stark reminder for corporations and individuals to invest heavily in cybersecurity protocols and data protection.";
    }
    if (text.includes("space") || text.includes("nasa") || text.includes("spacex") || text.includes("orbit")) {
      return "Pushes the boundaries of human exploration and commercial spaceflight. This lowers the cost of accessing space, paving the way for satellite internet expansion and interplanetary research.";
    }
    if (text.includes("startup") || text.includes("funding") || text.includes("vc") || text.includes("revenue")) {
      return "Indicates shifts in venture capital confidence and market demands. This affects which technologies will see rapid development and mainstream adoption over the next 2-5 years.";
    }
    if (text.includes("apple") || text.includes("google") || text.includes("microsoft") || text.includes("meta") || text.includes("amazon")) {
      return "Big tech moves dictate consumer habits and industry standards globally. This change will ripple across the developer ecosystem and affect billions of daily active users.";
    }
    return "Reflects the ongoing rapid iteration in the tech sector. Staying updated on these shifts is crucial for adapting to the continuous evolution of digital tools and consumer services.";
  };

  if (selectedNews) {
    return (
      <div className="discover-container detail-view" style={{ padding: '20px', paddingTop: '90px', paddingBottom: '110px', height: '100vh', overflowY: 'auto' }}>
        <button className="back-btn" onClick={() => setSelectedNews(null)}>
          <ChevronLeft size={20} /> Back to News
        </button>
        
        <div className="news-detail-content">
          <h2 className="detail-title">{selectedNews.title}</h2>
          <div className="news-meta detail-meta">
            <span className="news-source">{selectedNews.source}</span>
            <span className="news-time">{selectedNews.time}</span>
          </div>
          
          <div className="impact-section">
            <h3>🌍 Impact on Today's World</h3>
            <p>{getImpactAnalysis(selectedNews.title, selectedNews.summary)}</p>
          </div>

          <div 
            className="detail-body" 
            dangerouslySetInnerHTML={{ __html: selectedNews.fullText }} 
          />
          
          <div className="rating-section">
            <p>Rate this news:</p>
            <div className="stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  className={`star-btn ${selectedNews.rating >= star ? 'filled' : ''}`}
                  onClick={() => handleRate(selectedNews.id, star)}
                >
                  <Star size={24} fill={selectedNews.rating >= star ? 'currentColor' : 'none'} />
                </button>
              ))}
            </div>
            {selectedNews.rating > 0 && <span className="rating-text">You rated this {selectedNews.rating} stars</span>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="discover-container" style={{ padding: '20px', paddingTop: '90px', paddingBottom: '110px', height: '100vh', overflowY: 'auto' }}>
      <div className="discover-header">
        <h2><Newspaper size={24} /> Tech News</h2>
        <p>Live updates from around the web</p>
      </div>
      
      {isLoading ? (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px', color: 'var(--text-secondary)' }}>
          <Loader2 className="animate-spin" size={32} />
        </div>
      ) : (
        <div className="news-list">
          {newsData.map((news) => (
            <div key={news.id} className="news-card" onClick={() => setSelectedNews(news)}>
              <h3 className="news-title">{news.title}</h3>
              <p className="news-summary">{news.summary}</p>
              <div className="news-meta">
                <span className="news-source">{news.source}</span>
                <span className="news-time">{news.time}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Discover;
