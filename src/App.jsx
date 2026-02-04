import React, { useState, useEffect, useRef } from 'react';
import { 
  Globe, 
  Server, 
  Laptop, 
  Search, 
  ArrowRight, 
  CheckCircle, 
  XCircle, 
  Network, 
  MapPin, 
  Database, 
  Award, 
  ShieldQuestion, 
  Settings,
  Mail,
  Router,
  Cloud,
  Home
} from 'lucide-react';

// --- スタイル定義 (カスタムアニメーション等) ---
const customStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&display=swap');
  
  body {
    font-family: 'Noto Sans JP', sans-serif;
  }

  .fade-in {
      animation: fadeIn 0.5s ease-out forwards;
  }

  @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
  }

  @keyframes bounce-in {
      0% { opacity: 0; transform: scale(0.8); }
      50% { transform: scale(1.05); }
      100% { opacity: 1; transform: scale(1); }
  }
  
  .animate-bounce-in {
      animation: bounce-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  }

  /* ドメインパーツのホバーエフェクト */
  .domain-part:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  }

  /* パケットの移動用トランジション */
  .packet-transition {
      transition: all 1s ease-in-out;
  }
`;

// --- データ定義 ---

const QUIZ_POOL = [
    {
        id: 1,
        question: "Webサイトを閲覧する際、ドメイン名をIPアドレスに変換する仕組みを何と呼ぶ？",
        options: ["DNS (Domain Name System)", "HTTP (HyperText Transfer Protocol)", "SSL (Secure Sockets Layer)", "VPN (Virtual Private Network)"],
        answer: 0,
        explanation: "正解！DNSはインターネット上の「電話帳」のようなもので、名前（ドメイン）と住所（IPアドレス）を対応付けます。"
    },
    {
        id: 2,
        question: "ドメイン「www.example.co.jp」において、一番大きな分類（トップレベルドメイン）はどこ？",
        options: ["www", "example", "co", "jp"],
        answer: 3,
        explanation: "正解！ドメインは右側ほど大きな分類になります。「jp」は日本という国を表すトップレベルドメインです。"
    },
    {
        id: 3,
        question: "PCが最初に問い合わせるDNSサーバ（問い合わせ窓口）のことを専門用語で何と呼ぶ？",
        options: ["ルートサーバ", "DNSキャッシュポイズニング", "DNSリゾルバ（キャッシュサーバ）", "権威DNSサーバ"],
        answer: 2,
        explanation: "正解！PCからの依頼を受けて、世界中のDNSサーバに聞き回ってくれるのが「DNSリゾルバ（キャッシュサーバ）」です。"
    },
    {
        id: 4,
        question: "「8.8.8.8」のようなIPアドレスで提供されている、誰でも利用可能なDNSサービスは何と呼ばれる？",
        options: ["プライベートIPアドレス", "パブリックDNS", "ローカルホスト", "デフォルトゲートウェイ"],
        answer: 1,
        explanation: "正解！Google Public DNSなどが有名です。プロバイダのDNSが遅い場合などに設定を変更することがあります。"
    },
    {
        id: 5,
        question: "世界中のドメイン情報を1台のサーバですべて管理することは可能？",
        options: ["可能だがコストがかかる", "不可能（分散管理されている）", "現在は1台で管理されている", "Googleがすべて管理している"],
        answer: 1,
        explanation: "正解！世界中には膨大な数のドメインがあるため、階層構造にして世界中のサーバで「分散管理」しています。"
    }
];

// --- コンポーネント ---

// 1. ドメインの仕組み
const Section1_Domain = () => {
    const [selectedPart, setSelectedPart] = useState(null);

    const parts = [
        { text: "www", label: "ホスト名", desc: "その組織の中にある特定のコンピュータ（Webサーバなど）の名前。", color: "bg-gray-100" },
        { text: "example", label: "組織名", desc: "会社や学校などの名前。早い者勝ちで登録できる。", color: "bg-blue-100" },
        { text: "co", label: "組織属性", desc: "組織の種類。「co」は企業、「ac」は学校、「go」は政府機関など。", color: "bg-indigo-100" },
        { text: "jp", label: "国 (TLD)", desc: "トップレベルドメイン。国（jp, us）や分野（com, org）を表す一番大きな分類。", color: "bg-purple-100" }
    ];

    return (
        <div className="flex flex-col items-center space-y-8 fade-in">
            <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-blue-800 mb-2">ドメイン名は「右」から読む</h2>
                <p className="text-gray-600">インターネット上の住所であるドメインは、右に行くほど大きな分類になります。<br/>各パーツをクリックして意味を確認しましょう。</p>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2 p-4 bg-white rounded-xl shadow-lg border border-gray-200">
                {parts.map((part, idx) => (
                    <div key={idx} className="flex items-center">
                        <button
                            onClick={() => setSelectedPart(part)}
                            className={`domain-part px-4 py-3 rounded-lg font-mono text-lg sm:text-2xl font-bold transition-all ${part.color} ${selectedPart?.text === part.text ? 'ring-4 ring-blue-400 scale-105' : 'hover:bg-opacity-80'}`}
                        >
                            {part.text}
                        </button>
                        {idx < parts.length - 1 && <span className="text-gray-400 text-xl font-bold mx-1">.</span>}
                    </div>
                ))}
            </div>

            <div className="h-40 w-full max-w-2xl flex items-center justify-center">
                {selectedPart ? (
                    <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500 w-full animate-bounce-in">
                        <h3 className="text-xl font-bold text-blue-900 flex items-center gap-2">
                            <Search size={24} /> {selectedPart.label} ({selectedPart.text})
                        </h3>
                        <p className="text-gray-700 mt-2 text-lg">{selectedPart.desc}</p>
                    </div>
                ) : (
                    <p className="text-gray-400 text-lg">上の単語をクリックして詳細を表示</p>
                )}
            </div>
        </div>
    );
};

// 2. DNSの全体像（統合版）
const Section2_FullFlow = () => {
    const [step, setStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    
    // ステップ定義
    // 0: 待機
    // 1: PC -> Resolver (問い合わせ)
    // 2: Resolver -> Root (問い合わせ)
    // 3: Root -> Resolver (返答: TLD紹介)
    // 4: Resolver -> TLD (問い合わせ)
    // 5: TLD -> Resolver (返答: Auth紹介)
    // 6: Resolver -> Auth (問い合わせ)
    // 7: Auth -> Resolver (返答: IP解決)
    // 8: Resolver -> PC (完了)

    useEffect(() => {
        let timer;
        if (isPlaying) {
            if (step < 8) {
                timer = setTimeout(() => {
                    setStep(prev => prev + 1);
                }, 2000); // 2秒ごとにステップ進行
            } else {
                setIsPlaying(false);
            }
        }
        return () => clearTimeout(timer);
    }, [isPlaying, step]);

    const startAnimation = () => {
        setStep(0);
        setIsPlaying(true);
        setTimeout(() => setStep(1), 100);
    };

    const reset = () => {
        setStep(0);
        setIsPlaying(false);
    };

    // パケットの位置計算
    const getPacketPosition = (s) => {
        // コンテナに対する相対位置(%)
        switch(s) {
            case 0: return { top: '80%', left: '10%', opacity: 0 }; // PC (Hidden)
            case 1: return { top: '50%', left: '40%', opacity: 1 }; // Resolverへ
            case 2: return { top: '15%', left: '80%', opacity: 1 }; // Rootへ
            case 3: return { top: '50%', left: '40%', opacity: 1 }; // Resolverへ戻る
            case 4: return { top: '45%', left: '80%', opacity: 1 }; // TLDへ
            case 5: return { top: '50%', left: '40%', opacity: 1 }; // Resolverへ戻る
            case 6: return { top: '75%', left: '80%', opacity: 1 }; // Authへ
            case 7: return { top: '50%', left: '40%', opacity: 1 }; // Resolverへ戻る(解決)
            case 8: return { top: '80%', left: '10%', opacity: 1 }; // PCへ戻る
            default: return { top: '80%', left: '10%', opacity: 0 };
        }
    };

    const packetStyle = getPacketPosition(step);
    
    // パケットの色と中身
    const isQuestion = [1, 2, 4, 6].includes(step);
    const packetColor = isQuestion ? "bg-blue-500" : "bg-green-500";

    // 解説テキスト
    const explanations = [
        "開始ボタンを押して、名前解決の旅に出よう！",
        "PC：「example.co.jp のIPアドレスを教えて！」→ リゾルバへ",
        "リゾルバ：「知らないからルートサーバに聞こう。.jpはどこ？」",
        "ルート：「私は知らないけど、.jpを管理するサーバなら知ってるよ」",
        "リゾルバ：「jpサーバさん、example.co.jp はどこ？」",
        "TLD：「詳しくは知らないけど、example.co.jp の管理サーバなら知ってるよ」",
        "リゾルバ：「権威サーバさん、www.example.co.jp のIP教えて！」",
        "権威サーバ：「それなら知ってるよ！ 192.0.2.1 だよ！」",
        "リゾルバ：「PCくん、おまたせ！ IPアドレスは 192.0.2.1 だよ！」"
    ];

    return (
        <div className="flex flex-col items-center space-y-4 fade-in w-full">
            <div className="text-center mb-2">
                <h2 className="text-2xl font-bold text-blue-800 mb-2">名前解決の全体像（反復問い合わせ）</h2>
                <p className="text-gray-600">リゾルバがPCの代わりに、世界中のサーバをたらい回し（バケツリレー）にされながら答えを探します。</p>
            </div>

            {/* アニメーションステージ */}
            <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-lg border border-gray-200 h-[450px] p-4 overflow-hidden">
                
                {/* 1. PC (左下) */}
                <div className="absolute bottom-8 left-8 flex flex-col items-center z-10">
                    <Laptop size={48} className={`text-gray-700 ${step === 0 || step === 8 ? 'scale-110' : ''} transition-transform`} />
                    <span className="font-bold text-sm bg-gray-100 px-2 rounded mt-1">PC</span>
                    {step === 8 && (
                        <div className="absolute -top-10 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-bold animate-bounce whitespace-nowrap border border-green-300">
                            192.0.2.1 !
                        </div>
                    )}
                </div>

                {/* 2. リゾルバ (中央) */}
                <div className="absolute top-1/2 left-[40%] transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center z-10">
                    <Server size={64} className={`text-blue-600 ${[1,3,5,7].includes(step) ? 'scale-110' : ''} transition-transform`} />
                    <span className="font-bold text-sm bg-blue-100 px-2 rounded mt-1 text-center">DNSリゾルバ<br/>(問い合わせ窓口)</span>
                </div>

                {/* 3. サーバ群 (右側) */}
                <div className="absolute right-8 top-8 bottom-8 flex flex-col justify-between w-48">
                    {/* Root */}
                    <div className={`flex items-center gap-2 p-2 rounded transition-all ${step === 2 || step === 3 ? 'bg-red-50 border-red-200 scale-105 shadow-md' : 'opacity-70'}`}>
                        <Globe size={32} className="text-red-500" />
                        <div className="text-xs">
                            <div className="font-bold">ルートサーバ (.)</div>
                            <div className="text-gray-500">全ての頂点</div>
                        </div>
                    </div>
                    
                    {/* TLD */}
                    <div className={`flex items-center gap-2 p-2 rounded transition-all ${step === 4 || step === 5 ? 'bg-purple-50 border-purple-200 scale-105 shadow-md' : 'opacity-70'}`}>
                        <MapPin size={32} className="text-purple-500" />
                        <div className="text-xs">
                            <div className="font-bold">TLDサーバ (jp)</div>
                            <div className="text-gray-500">国や組織の管理</div>
                        </div>
                    </div>

                    {/* Auth */}
                    <div className={`flex items-center gap-2 p-2 rounded transition-all ${step === 6 || step === 7 ? 'bg-green-50 border-green-200 scale-105 shadow-md' : 'opacity-70'}`}>
                        <Database size={32} className="text-green-500" />
                        <div className="text-xs">
                            <div className="font-bold">権威サーバ</div>
                            <div className="text-gray-500">example.co.jp</div>
                        </div>
                    </div>
                </div>

                {/* パケット (移動物体) */}
                <div 
                    className={`absolute z-20 flex flex-col items-center justify-center w-10 h-10 rounded-full text-white font-bold shadow-lg packet-transition ${packetColor}`}
                    style={{ 
                        top: packetStyle.top, 
                        left: packetStyle.left, 
                        opacity: packetStyle.opacity,
                        transform: 'translate(-50%, -50%)' 
                    }}
                >
                    {isQuestion ? <ShieldQuestion size={20} /> : <Mail size={20} />}
                </div>

                {/* 接続線 (SVG) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" style={{ opacity: 0.2 }}>
                    {/* PC -> Resolver */}
                    <line x1="12%" y1="85%" x2="38%" y2="52%" stroke="black" strokeWidth="2" strokeDasharray="5,5" />
                    {/* Resolver -> Root */}
                    <line x1="42%" y1="48%" x2="80%" y2="15%" stroke="black" strokeWidth="2" strokeDasharray="5,5" />
                    {/* Resolver -> TLD */}
                    <line x1="42%" y1="50%" x2="80%" y2="50%" stroke="black" strokeWidth="2" strokeDasharray="5,5" />
                    {/* Resolver -> Auth */}
                    <line x1="42%" y1="52%" x2="80%" y2="85%" stroke="black" strokeWidth="2" strokeDasharray="5,5" />
                </svg>

                {/* 状況説明吹き出し */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 w-full max-w-lg">
                    <div className="bg-yellow-50 border-2 border-yellow-200 p-3 rounded-xl text-center shadow-sm">
                        <p className="font-bold text-gray-800 text-sm md:text-base">{explanations[step]}</p>
                    </div>
                </div>
            </div>

            {/* コントロールボタン */}
            <div className="flex gap-4">
                {!isPlaying && step === 0 && (
                    <button 
                        onClick={startAnimation} 
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full shadow-lg flex items-center gap-2 transition-transform hover:scale-105"
                    >
                        <Network size={20} /> 名前解決をスタート
                    </button>
                )}
                
                {step === 8 && (
                    <button 
                        onClick={reset} 
                        className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-2 px-6 rounded-full shadow flex items-center gap-2"
                    >
                        もう一度見る
                    </button>
                )}

                {isPlaying && (
                     <div className="text-blue-500 font-bold animate-pulse flex items-center gap-2">
                        問い合わせ中...
                    </div>
                )}
            </div>
        </div>
    );
};

// 3. クライアント設定 (改修版: DHCP/手動切り替え)
const Section3_Settings = () => {
    const [mode, setMode] = useState('auto'); // 'auto' | 'manual'

    return (
        <div className="flex flex-col items-center space-y-6 fade-in w-full">
            <div className="text-center">
                <h2 className="text-2xl font-bold text-blue-800 mb-2">DNSサーバは誰が教えてくれる？</h2>
                <p className="text-gray-600">
                    DNSサーバのアドレスは、通常は意識しなくても自動で設定されます。<br/>
                    手動で設定することも可能です。それぞれの仕組みを見てみましょう。
                </p>
            </div>

            {/* タブ切り替え */}
            <div className="flex bg-gray-200 p-1 rounded-lg">
                <button 
                    onClick={() => setMode('auto')}
                    className={`px-4 sm:px-6 py-2 rounded-md font-bold transition-all text-sm sm:text-base ${mode === 'auto' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    自動設定 (DHCP)
                </button>
                <button 
                    onClick={() => setMode('manual')}
                    className={`px-4 sm:px-6 py-2 rounded-md font-bold transition-all text-sm sm:text-base ${mode === 'manual' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    カスタム設定 (手動)
                </button>
            </div>

            {/* メインコンテンツエリア */}
            <div className="w-full max-w-4xl bg-white rounded-xl shadow-lg border border-gray-200 p-6 min-h-[400px]">
                {mode === 'auto' ? (
                    <div className="flex flex-col md:flex-row gap-8 items-center h-full">
                        {/* 左：図解 */}
                        <div className="flex-1 flex flex-col items-center space-y-4">
                            <div className="relative flex items-center justify-between w-full p-4">
                                {/* PC */}
                                <div className="flex flex-col items-center z-10">
                                    <Laptop size={40} className="text-gray-700" />
                                    <div className="text-xs font-bold mt-1 bg-gray-100 px-2 rounded">PC</div>
                                </div>
                                {/* 線1 */}
                                <div className="flex-1 h-1 bg-gray-300 mx-2 relative">
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] text-gray-500 whitespace-nowrap">
                                        DHCPで配布
                                    </div>
                                    <ArrowRight size={16} className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-300" />
                                </div>
                                {/* Router */}
                                <div className="flex flex-col items-center z-10">
                                    <div className="relative">
                                        <Router size={48} className="text-blue-600" />
                                        <div className="absolute -right-2 -top-2 bg-yellow-400 text-xs font-bold px-1 rounded-full border border-yellow-500 animate-pulse">DHCP</div>
                                    </div>
                                    <div className="text-xs font-bold mt-1 bg-blue-50 text-blue-800 px-2 rounded text-center">Wi-Fiルーター</div>
                                </div>
                                {/* 線2 */}
                                <div className="flex-1 h-1 bg-gray-300 mx-2 relative">
                                     <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] text-gray-500 whitespace-nowrap">
                                        問い合わせ転送
                                    </div>
                                    <ArrowRight size={16} className="absolute right-0 top-1/2 transform -translate-y-1/2 text-gray-300" />
                                </div>
                                {/* ISP */}
                                <div className="flex flex-col items-center z-10">
                                    <Cloud size={48} className="text-purple-500" />
                                    <div className="text-xs font-bold mt-1 bg-purple-50 text-purple-800 px-2 rounded text-center">プロバイダDNS</div>
                                </div>
                            </div>
                            
                            <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg text-sm text-gray-700 w-full">
                                <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2"><Home size={16}/> 家庭・学校での接続</h4>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>PCを起動すると、<strong>ルーター（DHCPサーバ）</strong>が自動的に「IPアドレス」と「DNSサーバ情報」を教えてくれます。</li>
                                    <li>ルーターが「僕に聞いてね（DNSフォワーダ）」と言う場合や、「プロバイダのDNSを使ってね」と教える場合があります。</li>
                                </ul>
                            </div>
                        </div>

                        {/* 右：設定画面（自動） */}
                        <div className="w-full md:w-80 bg-gray-100 rounded-lg shadow border border-gray-300 overflow-hidden font-sans text-xs sm:text-sm">
                            <div className="bg-gray-200 px-3 py-2 border-b border-gray-300 flex items-center gap-2">
                                <Settings size={14} className="text-gray-600" />
                                <span className="font-bold text-gray-700">ネットワーク設定 (自動)</span>
                            </div>
                            <div className="p-4 bg-white space-y-4">
                                <div className="space-y-1 opacity-50">
                                    <label className="block text-gray-600 font-medium">IP設定</label>
                                    <select className="w-full border border-gray-300 rounded px-2 py-1 bg-gray-50" disabled>
                                        <option>自動 (DHCP)</option>
                                    </select>
                                </div>
                                
                                <div className="p-3 border border-gray-200 bg-gray-50 rounded-lg">
                                    <label className="block text-gray-500 font-bold mb-1">DNSサーバー</label>
                                    <div className="flex items-center gap-2 text-gray-400">
                                        <span className="w-10">自動:</span>
                                        <input type="text" value="192.168.1.1" disabled className="flex-1 border border-gray-200 rounded px-2 py-1 font-mono bg-gray-100" />
                                    </div>
                                    <div className="text-[10px] text-gray-400 mt-1 text-right">※ルーターのアドレス等が自動設定されます</div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col md:flex-row gap-8 items-center h-full fade-in">
                        {/* 左：図解 */}
                        <div className="flex-1 flex flex-col items-center space-y-4">
                            <div className="relative flex items-center justify-between w-full p-4">
                                {/* PC */}
                                <div className="flex flex-col items-center z-10">
                                    <Laptop size={40} className="text-gray-700" />
                                    <div className="text-xs font-bold mt-1 bg-gray-100 px-2 rounded">PC</div>
                                </div>
                                {/* 線 (Direct) */}
                                <div className="flex-1 h-1 bg-blue-300 mx-2 relative">
                                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-[10px] text-blue-600 font-bold whitespace-nowrap">
                                        直接問い合わせ
                                    </div>
                                    <ArrowRight size={16} className="absolute right-0 top-1/2 transform -translate-y-1/2 text-blue-300" />
                                </div>
                                {/* Google */}
                                <div className="flex flex-col items-center z-10">
                                    <Globe size={48} className="text-green-500" />
                                    <div className="text-xs font-bold mt-1 bg-green-50 text-green-800 px-2 rounded text-center">Google DNS<br/>(8.8.8.8)</div>
                                </div>
                            </div>
                            
                             <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg text-sm text-gray-700 w-full">
                                <h4 className="font-bold text-yellow-800 mb-2 flex items-center gap-2"><ShieldQuestion size={16}/> カスタム設定を使う理由</h4>
                                <ul className="list-disc pl-5 space-y-1">
                                    <li>プロバイダのDNSが遅い・調子が悪いときに切り替えることがあります。</li>
                                    <li>セキュリティ強化のために特定のDNSを使うこともあります。</li>
                                </ul>
                            </div>
                        </div>

                         {/* 右：設定画面（手動） */}
                        <div className="w-full md:w-80 bg-gray-100 rounded-lg shadow border border-gray-300 overflow-hidden font-sans text-xs sm:text-sm">
                            <div className="bg-gray-200 px-3 py-2 border-b border-gray-300 flex items-center gap-2">
                                <Settings size={14} className="text-gray-600" />
                                <span className="font-bold text-gray-700">ネットワーク設定 (手動)</span>
                            </div>
                            <div className="p-4 bg-white space-y-4">
                                <div className="space-y-1">
                                    <label className="block text-gray-600 font-medium">IP設定</label>
                                    <select className="w-full border border-gray-300 rounded px-2 py-1 bg-white" disabled>
                                        <option>手動</option>
                                    </select>
                                </div>
                                
                                <div className="p-3 border border-blue-200 bg-blue-50 rounded-lg">
                                    <label className="block text-blue-800 font-bold mb-1">DNSサーバー</label>
                                    <div className="flex items-center gap-2">
                                        <span className="text-gray-400 w-10">優先:</span>
                                        <input type="text" value="8.8.8.8" readOnly className="flex-1 border border-gray-300 rounded px-2 py-1 font-mono text-gray-800 focus:ring-2 focus:ring-blue-400 outline-none" />
                                    </div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-gray-400 w-10">代替:</span>
                                        <input type="text" value="8.8.4.4" readOnly className="flex-1 border border-gray-300 rounded px-2 py-1 font-mono text-gray-800" />
                                    </div>
                                </div>
                                <div className="flex justify-end pt-2">
                                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700 shadow">保存</button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// 4. チャレンジ問題 (旧 Section 5)
const Section4_Quiz = () => {
    const [gameState, setGameState] = useState('intro'); // intro, playing, finished
    const [questions, setQuestions] = useState([]);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    // クイズ開始処理
    const startQuiz = () => {
        // シャッフルして3問抽出
        const shuffled = [...QUIZ_POOL].sort(() => 0.5 - Math.random());
        setQuestions(shuffled.slice(0, 3));
        setCurrentQIndex(0);
        setScore(0);
        setGameState('playing');
        setShowFeedback(false);
    };

    const handleAnswer = (optionIndex) => {
        const currentQ = questions[currentQIndex];
        const correct = optionIndex === currentQ.answer;
        
        setIsCorrect(correct);
        if (correct) setScore(s => s + 1);
        setShowFeedback(true);
    };

    const nextQuestion = () => {
        if (currentQIndex < questions.length - 1) {
            setCurrentQIndex(prev => prev + 1);
            setShowFeedback(false);
        } else {
            setGameState('finished');
        }
    };

    if (gameState === 'intro') {
        return (
            <div className="flex flex-col items-center justify-center space-y-6 fade-in text-center py-10">
                <ShieldQuestion size={80} className="text-blue-500" />
                <h2 className="text-3xl font-bold text-gray-800">DNSマスターへの挑戦</h2>
                <p className="text-lg text-gray-600 max-w-md">
                    学習した内容からランダムで3問出題されます。<br/>
                    全問正解して「DNSマスター」の称号を手に入れよう！
                </p>
                <button onClick={startQuiz} className="bg-blue-600 text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg hover:bg-blue-700 hover:scale-105 transition-all">
                    挑戦する！
                </button>
            </div>
        );
    }

    if (gameState === 'finished') {
        const isMaster = score === 3;
        return (
            <div className="flex flex-col items-center justify-center space-y-6 fade-in text-center py-8">
                {isMaster ? (
                    <>
                        <Award size={100} className="text-yellow-500 animate-bounce" />
                        <h2 className="text-4xl font-bold text-yellow-600">おめでとう！<br/>DNSマスターです！</h2>
                        <p className="text-xl text-gray-700">DNSの仕組みを完全に理解しましたね。</p>
                    </>
                ) : (
                    <>
                        <div className="text-gray-400 font-bold text-6xl">{score} / 3</div>
                        <h2 className="text-2xl font-bold text-gray-700">おしい！あと少し！</h2>
                        <p className="text-gray-600">復習してもう一度チャレンジしよう。</p>
                    </>
                )}
                <button onClick={startQuiz} className="bg-blue-600 text-white font-bold px-8 py-3 rounded-full hover:bg-blue-700 transition-colors mt-4">
                    再挑戦する
                </button>
            </div>
        );
    }

    // Playing
    const currentQ = questions[currentQIndex];
    return (
        <div className="w-full max-w-2xl mx-auto fade-in">
            <div className="flex justify-between items-center mb-6">
                <span className="font-bold text-gray-500">第 {currentQIndex + 1} 問</span>
                <div className="flex gap-1">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className={`h-2 w-8 rounded-full ${i < currentQIndex ? 'bg-blue-500' : 'bg-gray-200'}`}></div>
                    ))}
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-6">{currentQ.question}</h3>
                
                <div className="space-y-3">
                    {currentQ.options.map((opt, idx) => (
                        <button
                            key={idx}
                            disabled={showFeedback}
                            onClick={() => handleAnswer(idx)}
                            className={`w-full text-left p-4 rounded-lg border-2 font-medium transition-all ${
                                showFeedback 
                                    ? idx === currentQ.answer 
                                        ? 'border-green-500 bg-green-50 text-green-700' 
                                        : 'border-gray-200 text-gray-400'
                                    : 'border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700'
                            }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            </div>

            {showFeedback && (
                <div className={`p-6 rounded-xl animate-bounce-in ${isCorrect ? 'bg-green-100 border border-green-300' : 'bg-red-100 border border-red-300'}`}>
                    <div className="flex items-center gap-3 mb-2">
                        {isCorrect ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />}
                        <span className={`font-bold text-lg ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                            {isCorrect ? '正解！' : '残念...'}
                        </span>
                    </div>
                    <p className="text-gray-700 mb-4">{currentQ.explanation}</p>
                    <button onClick={nextQuestion} className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors">
                        {currentQIndex < 2 ? '次の問題へ' : '結果を見る'}
                    </button>
                </div>
            )}
        </div>
    );
};

// メインアプリ
export default function App() {
    const [section, setSection] = useState(0);

    const sections = [
        { id: 'domain', title: '1. ドメインの構造', component: <Section1_Domain /> },
        { id: 'flow', title: '2. 名前解決の全体像', component: <Section2_FullFlow /> },
        { id: 'client', title: '3. クライアント設定', component: <Section3_Settings /> },
        { id: 'quiz', title: '4. 確認テスト', component: <Section4_Quiz /> },
    ];

    return (
        <div className="min-h-screen flex flex-col bg-blue-50 text-gray-800 pb-20 font-sans">
            <style>{customStyles}</style>
            
            {/* ヘッダー */}
            <header className="bg-white shadow-sm border-b border-blue-100 sticky top-0 z-50">
                <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <h1 className="text-xl md:text-2xl font-bold text-blue-900 flex items-center gap-2">
                        <Network className="text-blue-600" /> DNSの仕組み
                    </h1>
                    <div className="text-sm text-gray-500 hidden sm:block">情報Ⅰ Web教材</div>
                </div>
                {/* プログレスバー */}
                <div className="w-full h-1 bg-gray-200">
                    <div 
                        className="h-full bg-blue-500 transition-all duration-500 ease-out" 
                        style={{ width: `${((section + 1) / sections.length) * 100}%` }}
                    ></div>
                </div>
            </header>

            {/* メインコンテンツ */}
            <main className="flex-1 max-w-4xl mx-auto w-full p-4 md:p-8 flex flex-col items-center">
                <div className="w-full mb-8 flex justify-between items-end border-b border-gray-300 pb-2">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800">{sections[section].title}</h2>
                    <span className="text-gray-400 font-mono text-xl">{section + 1} / {sections.length}</span>
                </div>

                {/* セクションの中身 */}
                <div className="w-full min-h-[400px] flex justify-center">
                    {sections[section].component}
                </div>
            </main>

            {/* フッターナビゲーション */}
            <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 p-4 shadow-lg z-50">
                <div className="max-w-4xl mx-auto flex justify-between items-center">
                    <button
                        onClick={() => setSection(Math.max(0, section - 1))}
                        disabled={section === 0}
                        className={`px-6 py-2 rounded-lg font-bold border transition-colors ${
                            section === 0 
                                ? 'text-gray-300 border-gray-200 cursor-not-allowed' 
                                : 'text-gray-600 border-gray-300 hover:bg-gray-100'
                        }`}
                    >
                        前へ
                    </button>

                    <div className="hidden sm:flex gap-2">
                        {sections.map((_, idx) => (
                            <div 
                                key={idx} 
                                onClick={() => setSection(idx)}
                                className={`w-3 h-3 rounded-full cursor-pointer transition-all ${
                                    section === idx ? 'bg-blue-600 scale-125' : 'bg-gray-300 hover:bg-blue-300'
                                }`}
                            ></div>
                        ))}
                    </div>

                    <button
                        onClick={() => setSection(Math.min(sections.length - 1, section + 1))}
                        disabled={section === sections.length - 1}
                        className={`px-6 py-2 rounded-lg font-bold transition-colors flex items-center gap-2 ${
                            section === sections.length - 1
                                ? 'bg-gray-300 text-white cursor-not-allowed'
                                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md'
                        }`}
                    >
                        次へ <ArrowRight size={18} />
                    </button>
                </div>
            </footer>
        </div>
    );
}