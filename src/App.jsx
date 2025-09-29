import React, { useState, useEffect, createContext, useContext } from 'react';
import { RefreshCw, ChevronRight, ArrowLeft, Loader2, BookOpen, Clock, TrendingUp } from 'lucide-react';

// Mock Health News Data
const mockNewsArticles = [
  {
    id: 1,
    title: "New Study Links Mediterranean Diet to Reduced Risk of Heart Disease",
    source: "Health Research Journal",
    publishedAt: "2025-09-29T10:30:00Z",
    content: "A comprehensive 10-year study involving 50,000 participants across multiple countries has found that following a Mediterranean diet can reduce the risk of heart disease by up to 30%. The study, published in the New England Journal of Medicine, tracked participants who consumed high amounts of olive oil, fish, vegetables, and whole grains while limiting processed foods and red meat. Researchers noted that the protective effects were most pronounced in participants over 50 years old. The Mediterranean diet's emphasis on anti-inflammatory foods appears to play a crucial role in cardiovascular protection. Dr. Sarah Martinez, the lead researcher, emphasized that the diet's benefits extend beyond heart health, showing positive effects on brain function and longevity as well.",
    category: "Nutrition"
  },
  {
    id: 2,
    title: "Breakthrough in Alzheimer's Treatment Shows Promise in Early Trials",
    source: "Medical News Today",
    publishedAt: "2025-09-28T14:15:00Z",
    content: "Researchers at Stanford University have announced promising results from Phase II trials of a new Alzheimer's drug that targets amyloid plaques in the brain. The experimental treatment, called ALZ-2024, showed a 40% reduction in cognitive decline over 18 months compared to placebo. The study involved 800 patients in early-stage Alzheimer's disease across 15 medical centers. Side effects were minimal, with only mild headaches reported in 12% of participants. The drug works by enhancing the brain's natural ability to clear toxic proteins that accumulate in Alzheimer's disease. If Phase III trials are successful, the treatment could be available within 3-4 years, offering hope to millions of families affected by this devastating condition.",
    category: "Research"
  },
  {
    id: 3,
    title: "Sleep Quality Linked to Immune System Strength, New Research Confirms",
    source: "Sleep Medicine Review",
    publishedAt: "2025-09-27T09:45:00Z",
    content: "A groundbreaking study from the University of California has definitively linked sleep quality to immune system function. Researchers monitored 1,200 adults for two years, tracking their sleep patterns and immune responses to various pathogens. Participants who consistently got 7-9 hours of quality sleep showed 70% stronger immune responses compared to those who slept less than 6 hours nightly. The study also revealed that sleep disruption, even for just one night, can reduce white blood cell effectiveness by up to 30%. Deep sleep phases were identified as particularly crucial for immune memory formation. The research suggests that improving sleep hygiene could be one of the most effective ways to boost overall health and disease resistance.",
    category: "Sleep Health"
  },
  {
    id: 4,
    title: "Exercise Prescription Programs Gain Momentum in Healthcare Systems",
    source: "Healthcare Innovation",
    publishedAt: "2025-09-26T16:20:00Z",
    content: "Healthcare systems across the United States are increasingly adopting 'exercise prescription' programs, where doctors prescribe specific physical activities instead of, or alongside, traditional medications. The Cleveland Clinic reports a 45% reduction in blood pressure medications among patients enrolled in their 6-month exercise prescription program. Participants receive personalized workout plans based on their health conditions, fitness levels, and preferences. The program includes regular check-ins with exercise physiologists and integration with primary care providers. Early results show significant improvements in diabetes management, mental health, and cardiovascular outcomes. Insurance companies are beginning to cover these programs, recognizing their cost-effectiveness compared to traditional treatment methods.",
    category: "Preventive Care"
  },
  {
    id: 5,
    title: "Mental Health Apps Show Effectiveness in Clinical Trials",
    source: "Digital Health Journal",
    publishedAt: "2025-09-25T11:00:00Z",
    content: "A meta-analysis of 25 clinical trials involving mental health applications has shown significant benefits for users dealing with anxiety and depression. The study, encompassing over 10,000 participants, found that evidence-based mental health apps can reduce anxiety symptoms by an average of 32% and depression scores by 28% over 8-12 weeks of use. Apps that incorporated cognitive behavioral therapy (CBT) techniques and mindfulness exercises showed the highest effectiveness rates. Importantly, the study noted that apps with professional oversight and personalized content performed significantly better than generic wellness apps. The research suggests that digital mental health tools could complement traditional therapy, especially in addressing the growing treatment gap in mental healthcare access.",
    category: "Mental Health"
  }
];

// AI Service Mock
class AIService {
  static async summarizeArticle(article) {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const summaries = {
      1: {
        tldr: "Mediterranean diet reduces heart disease risk by 30% in 10-year study of 50,000 people.",
        keyTakeaways: [
          "Olive oil, fish, vegetables, and whole grains provide cardiovascular protection",
          "Effects most pronounced in people over 50 years old",
          "Benefits extend beyond heart health to brain function and longevity"
        ]
      },
      2: {
        tldr: "New Alzheimer's drug ALZ-2024 shows 40% reduction in cognitive decline in Phase II trials.",
        keyTakeaways: [
          "800 patients showed significant improvement over 18 months",
          "Minimal side effects with only mild headaches in 12% of participants",
          "Could be available in 3-4 years if Phase III trials succeed"
        ]
      },
      3: {
        tldr: "Quality sleep (7-9 hours) boosts immune system strength by 70% compared to poor sleepers.",
        keyTakeaways: [
          "Sleep disruption for even one night reduces white blood cell effectiveness by 30%",
          "Deep sleep phases are crucial for immune memory formation",
          "Good sleep hygiene is one of the most effective health boosters"
        ]
      },
      4: {
        tldr: "Exercise prescription programs show 45% reduction in blood pressure medications at Cleveland Clinic.",
        keyTakeaways: [
          "Personalized workout plans based on individual health conditions and fitness levels",
          "Significant improvements in diabetes, mental health, and heart outcomes",
          "Insurance companies beginning to cover these cost-effective programs"
        ]
      },
      5: {
        tldr: "Mental health apps reduce anxiety by 32% and depression by 28% in clinical trials.",
        keyTakeaways: [
          "Meta-analysis of 25 trials involving over 10,000 participants",
          "CBT and mindfulness-based apps showed highest effectiveness",
          "Professional oversight and personalized content crucial for success"
        ]
      }
    };
    
    return summaries[article.id] || {
      tldr: "AI summary generated for health article.",
      keyTakeaways: ["Key insight 1", "Key insight 2", "Key insight 3"]
    };
  }

  static async simplifyArticle(article) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const simplified = {
      1: "Think of the Mediterranean diet as your heart's best friend! 🫒 Imagine your arteries as highways - when you eat lots of olive oil, fish, and fresh vegetables (like people do in Greece and Italy), these foods act like a cleaning crew, keeping your heart's highways clear and smooth. A huge study followed 50,000 people for 10 years and found that those who ate this way had 30% fewer heart problems. It's like having a personal bodyguard for your heart! The best part? This diet doesn't just protect your heart - it also helps your brain stay sharp and may help you live longer. If you're over 50, the benefits are even stronger!",
      2: "Scientists have created a new medicine that might help people with Alzheimer's disease - think of it like a 'brain cleaner'! 🧠 Alzheimer's happens when sticky, harmful proteins build up in your brain, kind of like how plaque builds up on teeth. This new drug, called ALZ-2024, helps your brain's natural cleaning system work better to remove these harmful proteins. In a study with 800 people, those who took the medicine had their memory and thinking problems slow down by 40% compared to those who didn't get the real medicine. The really good news? Most people felt fine taking it, with only some mild headaches. If more tests go well, this could help millions of families dealing with Alzheimer's in just a few years.",
      3: "Your immune system is like your body's army, and sleep is when this army gets trained and recharged! 💤 Scientists watched 1,200 people for two years and discovered something amazing: people who sleep 7-9 hours each night have immune systems that are 70% stronger than those who sleep less than 6 hours. It's like the difference between having a well-trained army versus tired soldiers! Even missing just one good night's sleep can weaken your body's defenders by 30%. The deepest part of your sleep is especially important - that's when your immune system 'remembers' how to fight off germs for next time. So getting good sleep might be one of the easiest ways to stay healthy!",
      4: "Doctors are now 'prescribing' exercise like they prescribe medicine - and it's working amazingly well! 🏃‍♀️ Instead of just giving patients pills, doctors at places like the Cleveland Clinic are creating personalized workout plans for each person based on their health needs. Think of it like having a custom fitness plan designed just for you by medical experts. The results are incredible: people in these programs needed 45% fewer blood pressure medications! They also saw big improvements in diabetes control and felt much better mentally. The best part? Insurance companies are starting to pay for these programs because they work so well and cost much less than traditional treatments.",
      5: "Mental health apps on your phone can actually help you feel better - and science proves it! 📱 Researchers looked at 25 different studies involving over 10,000 people and found that the right mental health apps can reduce anxiety by about one-third and help with depression significantly. Think of these apps like having a pocket therapist available 24/7. The most helpful apps use proven techniques like cognitive behavioral therapy (CBT) - basically teaching your brain new, healthier ways to think about problems. The key is finding apps that have real mental health professionals involved in creating them, not just generic 'feel good' apps. While they can't replace talking to a real therapist, they can be a great complement to traditional mental health care."
    };
    
    return simplified[article.id] || "This article has been simplified for easier understanding.";
  }
}

// Context for managing app state
const NewsContext = createContext();

const NewsProvider = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState('load');
  const [articles, setArticles] = useState([]);
  const [summaries, setSummaries] = useState({});
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [simplifiedContent, setSimplifiedContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  
  const articlesPerPage = 3;
  
  const loadArticles = async () => {
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setArticles(mockNewsArticles);
    setLoading(false);
    setCurrentScreen('summarize');
  };
  
  const generateSummaries = async () => {
    setLoading(true);
    const newSummaries = {};
    
    for (const article of mockNewsArticles) {
      try {
        const summary = await AIService.summarizeArticle(article);
        newSummaries[article.id] = summary;
      } catch (error) {
        newSummaries[article.id] = {
          tldr: "Summary generation failed. Please try again.",
          keyTakeaways: ["Unable to generate key takeaways"]
        };
      }
    }
    
    setSummaries(newSummaries);
    setLoading(false);
    setCurrentScreen('feed');
  };
  
  const refreshFeed = async () => {
    setRefreshing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    // Simulate new content or re-generate summaries
    await generateSummaries();
    setRefreshing(false);
  };
  
  const viewArticle = async (article) => {
    setSelectedArticle(article);
    setCurrentScreen('expand');
    setLoading(true);
    
    try {
      const simplified = await AIService.simplifyArticle(article);
      setSimplifiedContent(simplified);
    } catch (error) {
      setSimplifiedContent("Sorry, we couldn't simplify this article right now. Please try again later.");
    }
    
    setLoading(false);
  };
  
  const goBack = () => {
    if (currentScreen === 'expand') {
      setCurrentScreen('feed');
      setSelectedArticle(null);
      setSimplifiedContent('');
    } else if (currentScreen === 'feed') {
      setCurrentScreen('summarize');
    } else if (currentScreen === 'summarize') {
      setCurrentScreen('load');
    }
  };

  return (
    <NewsContext.Provider value={{
      currentScreen,
      articles,
      summaries,
      selectedArticle,
      simplifiedContent,
      loading,
      currentPage,
      refreshing,
      articlesPerPage,
      setCurrentPage,
      loadArticles,
      generateSummaries,
      refreshFeed,
      viewArticle,
      goBack
    }}>
      {children}
    </NewsContext.Provider>
  );
};

// Screen 1: Load Articles
const LoadScreen = () => {
  const { loadArticles, loading } = useContext(NewsContext);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mx-auto mb-6 flex items-center justify-center">
            <BookOpen className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-800 mb-3">
            AI Health News Curator
          </h1>
          
          <p className="text-gray-600 mb-8">
            Get personalized health news summaries powered by AI
          </p>
          
          <button
            onClick={loadArticles}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-green-600 transition-all duration-200 disabled:opacity-50 flex items-center justify-center"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Loading Articles...
              </>
            ) : (
              'Start Reading'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// Screen 2: AI Summarization
const SummarizeScreen = () => {
  const { articles, generateSummaries, loading, goBack } = useContext(NewsContext);
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
            <button
              onClick={goBack}
              className="mb-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            
            <h2 className="text-2xl font-bold mb-2">AI Summarization</h2>
            <p className="opacity-90">Processing {articles.length} health articles</p>
          </div>
          
          <div className="p-6">
            <div className="space-y-4 mb-8">
              {articles.slice(0, 3).map((article, index) => (
                <div key={article.id} className="flex items-center p-4 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-purple-600 font-semibold">{index + 1}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800 line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">{article.source}</p>
                  </div>
                </div>
              ))}
              
              {articles.length > 3 && (
                <div className="text-center py-4">
                  <span className="text-gray-500 text-sm">
                    +{articles.length - 3} more articles
                  </span>
                </div>
              )}
            </div>
            
            <button
              onClick={generateSummaries}
              disabled={loading}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 px-6 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  AI is analyzing articles...
                </>
              ) : (
                'Generate AI Summaries'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Screen 3: News Feed with Pagination
const FeedScreen = () => {
  const {
    articles,
    summaries,
    currentPage,
    articlesPerPage,
    refreshing,
    setCurrentPage,
    refreshFeed,
    viewArticle,
    goBack
  } = useContext(NewsContext);
  
  const totalPages = Math.ceil(articles.length / articlesPerPage);
  const startIndex = (currentPage - 1) * articlesPerPage;
  const paginatedArticles = articles.slice(startIndex, startIndex + articlesPerPage);
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <div className="max-w-4xl mx-auto p-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <button
                onClick={goBack}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <button
                onClick={refreshFeed}
                disabled={refreshing}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
            
            <h2 className="text-2xl font-bold mb-2">Health News Feed</h2>
            <p className="opacity-90">AI-curated summaries • Page {currentPage} of {totalPages}</p>
          </div>
          
          <div className="p-6">
            {refreshing && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="w-6 h-6 animate-spin mr-2" />
                <span>Refreshing feed...</span>
              </div>
            )}
            
            {!refreshing && (
              <div className="space-y-6">
                {paginatedArticles.map((article) => {
                  const summary = summaries[article.id];
                  return (
                    <div key={article.id} className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <div className="flex items-center mb-2">
                              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium mr-2">
                                {article.category}
                              </span>
                              <div className="flex items-center text-gray-500 text-sm">
                                <Clock className="w-4 h-4 mr-1" />
                                {formatDate(article.publishedAt)}
                              </div>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">
                              {article.title}
                            </h3>
                            <p className="text-sm text-gray-600 mb-1">
                              {article.source}
                            </p>
                          </div>
                        </div>
                        
                        {summary && (
                          <div className="bg-gradient-to-r from-blue-50 to-green-50 p-4 rounded-xl mb-4">
                            <div className="flex items-center mb-2">
                              <TrendingUp className="w-4 h-4 text-blue-600 mr-1" />
                              <span className="text-sm font-medium text-blue-800">AI Summary</span>
                            </div>
                            <p className="text-gray-700 font-medium mb-3">
                              {summary.tldr}
                            </p>
                            <div>
                              <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Takeaways:</h4>
                              <ul className="space-y-1">
                                {summary.keyTakeaways.map((takeaway, index) => (
                                  <li key={index} className="text-sm text-gray-600 flex items-start">
                                    <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                                    {takeaway}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )}
                        
                        <button
                          onClick={() => viewArticle(article)}
                          className="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors"
                        >
                          Read Simplified Version
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            
            {!refreshing && totalPages > 1 && (
              <div className="flex justify-center items-center mt-8 space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-gray-200 transition-colors"
                >
                  Previous
                </button>
                
                <span className="px-4 py-2 text-sm text-gray-600">
                  Page {currentPage} of {totalPages}
                </span>
                
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-gray-100 rounded-lg disabled:opacity-50 hover:bg-gray-200 transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Screen 4: Expanded Article
const ExpandScreen = () => {
  const { selectedArticle, simplifiedContent, loading, goBack } = useContext(NewsContext);
  
  if (!selectedArticle) return null;
  
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="max-w-3xl mx-auto p-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-orange-500 to-yellow-500 p-6 text-white">
            <button
              onClick={goBack}
              className="mb-4 p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            
            <div className="flex items-center mb-2">
              <span className="bg-white/20 px-2 py-1 rounded-full text-xs font-medium mr-2">
                {selectedArticle.category}
              </span>
              <span className="text-sm opacity-90">
                {selectedArticle.source}
              </span>
            </div>
            
            <h1 className="text-2xl font-bold mb-2">
              {selectedArticle.title}
            </h1>
            
            <p className="text-sm opacity-75">
              {formatDate(selectedArticle.publishedAt)}
            </p>
          </div>
          
          <div className="p-6">
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin mr-3" />
                <div>
                  <p className="text-lg font-medium">AI is simplifying this article...</p>
                  <p className="text-sm text-gray-600">Making complex health information easy to understand</p>
                </div>
              </div>
            ) : (
              <div>
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 p-4 rounded-xl mb-6">
                  <div className="flex items-center mb-2">
                    <BookOpen className="w-5 h-5 text-orange-600 mr-2" />
                    <span className="font-semibold text-orange-800">Simplified by AI</span>
                  </div>
                  <p className="text-sm text-orange-700">
                    This article has been rewritten in plain language for easier understanding
                  </p>
                </div>
                
                <div className="prose prose-lg max-w-none">
                  <div className="text-gray-800 leading-relaxed text-base">
                    {simplifiedContent.split('\n').map((paragraph, index) => (
                      <p key={index} className="mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
                
                <div className="mt-8 p-4 bg-gray-50 rounded-xl">
                  <h3 className="font-semibold text-gray-800 mb-2">Want to read the original?</h3>
                  <p className="text-sm text-gray-600 mb-3">
                    The original technical article is available from {selectedArticle.source}
                  </p>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View Original Article →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <NewsProvider>
      <NewsApp />
    </NewsProvider>
  );
};

const NewsApp = () => {
  const { currentScreen } = useContext(NewsContext);
  
  const renderScreen = () => {
    switch (currentScreen) {
      case 'load':
        return <LoadScreen />;
      case 'summarize':
        return <SummarizeScreen />;
      case 'feed':
        return <FeedScreen />;
      case 'expand':
        return <ExpandScreen />;
      default:
        return <LoadScreen />;
    }
  };
  
  return (
    <div className="font-sans antialiased">
      {renderScreen()}
    </div>
  );
};

export default App;