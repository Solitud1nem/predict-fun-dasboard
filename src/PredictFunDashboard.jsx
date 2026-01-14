import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Users, Zap, Shield, Clock, ArrowUpRight, Activity, Wallet, TrendingDownIcon, Search, Grid, List, ChevronDown, ChevronUp, Filter } from 'lucide-react';

const PredictFunDashboard = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [timeframe, setTimeframe] = useState('24h');
    const [activeTab, setActiveTab] = useState('overview');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'table'
    const [sortConfig, setSortConfig] = useState({ key: 'volume24h', direction: 'desc' });
    const [searchQuery, setSearchQuery] = useState('');

    // ============================================================
    // ВАЖНО: Сейчас используются MOCK ДАННЫЕ для демонстрации
    // 
    // В реальном приложении события должны загружаться через:
    // 1. API predict.fun (если есть публичное API)
    // 2. Web3 запросы к смарт-контрактам на BNB Chain
    // 3. GraphQL endpoints (Dune Analytics, The Graph)
    // 4. Websocket для real-time обновлений
    // 
    // Пример интеграции:
    // const { data: markets, isLoading } = useQuery('markets', async () => {
    //   const response = await fetch('https://api.predict.fun/v1/markets');
    //   return response.json();
    // });
    // ============================================================

    // Mock data based on predict.fun features
    const markets = [
        {
            id: 1,
            title: 'Bitcoin цена выше $105K к концу января 2026',
            category: 'Crypto',
            yesPrice: 0.68,
            noPrice: 0.32,
            volume24h: 2847500,
            totalVolume: 8420000,
            participants: 1842,
            liquidity: 3200000,
            yieldAPY: 12.4,
            collateralYield: 45600,
            expiryDate: '2026-01-31',
            status: 'active',
            trend: 'up',
            change24h: 5.2,
            resolutionSource: 'CoinGecko',
            priceHistory: [
                { time: '00:00', yes: 0.62, no: 0.38 },
                { time: '04:00', yes: 0.64, no: 0.36 },
                { time: '08:00', yes: 0.65, no: 0.35 },
                { time: '12:00', yes: 0.66, no: 0.34 },
                { time: '16:00', yes: 0.67, no: 0.33 },
                { time: '20:00', yes: 0.68, no: 0.32 }
            ]
        },
        {
            id: 2,
            title: 'ETH достигнет $5000 до 15 февраля',
            category: 'Crypto',
            yesPrice: 0.45,
            noPrice: 0.55,
            volume24h: 1920000,
            totalVolume: 5670000,
            participants: 1234,
            liquidity: 2100000,
            yieldAPY: 15.7,
            collateralYield: 32940,
            expiryDate: '2026-02-15',
            status: 'active',
            trend: 'down',
            change24h: -2.3,
            resolutionSource: 'CoinMarketCap',
            priceHistory: [
                { time: '00:00', yes: 0.48, no: 0.52 },
                { time: '04:00', yes: 0.47, no: 0.53 },
                { time: '08:00', yes: 0.46, no: 0.54 },
                { time: '12:00', yes: 0.45, no: 0.55 },
                { time: '16:00', yes: 0.45, no: 0.55 },
                { time: '20:00', yes: 0.45, no: 0.55 }
            ]
        },
        {
            id: 3,
            title: 'BNB достигнет новый ATH в январе 2026',
            category: 'Crypto',
            yesPrice: 0.73,
            noPrice: 0.27,
            volume24h: 3450000,
            totalVolume: 12300000,
            participants: 2567,
            liquidity: 4800000,
            yieldAPY: 18.2,
            collateralYield: 87360,
            expiryDate: '2026-01-31',
            status: 'active',
            trend: 'up',
            change24h: 8.4,
            resolutionSource: 'Binance',
            priceHistory: [
                { time: '00:00', yes: 0.65, no: 0.35 },
                { time: '04:00', yes: 0.68, no: 0.32 },
                { time: '08:00', yes: 0.70, no: 0.30 },
                { time: '12:00', yes: 0.71, no: 0.29 },
                { time: '16:00', yes: 0.72, no: 0.28 },
                { time: '20:00', yes: 0.73, no: 0.27 }
            ]
        },
        {
            id: 4,
            title: 'Trump объявит о новой криптополитике до февраля',
            category: 'Politics',
            yesPrice: 0.58,
            noPrice: 0.42,
            volume24h: 2100000,
            totalVolume: 7890000,
            participants: 1890,
            liquidity: 2900000,
            yieldAPY: 14.1,
            collateralYield: 40890,
            expiryDate: '2026-02-28',
            status: 'active',
            trend: 'up',
            change24h: 3.7,
            resolutionSource: 'Reuters',
            priceHistory: [
                { time: '00:00', yes: 0.54, no: 0.46 },
                { time: '04:00', yes: 0.55, no: 0.45 },
                { time: '08:00', yes: 0.56, no: 0.44 },
                { time: '12:00', yes: 0.57, no: 0.43 },
                { time: '16:00', yes: 0.57, no: 0.43 },
                { time: '20:00', yes: 0.58, no: 0.42 }
            ]
        },
        {
            id: 5,
            title: 'SEC одобрит ETH ETF до марта 2026',
            category: 'Regulation',
            yesPrice: 0.34,
            noPrice: 0.66,
            volume24h: 1560000,
            totalVolume: 4230000,
            participants: 987,
            liquidity: 1800000,
            yieldAPY: 11.9,
            collateralYield: 21420,
            expiryDate: '2026-03-31',
            status: 'active',
            trend: 'down',
            change24h: -1.8,
            resolutionSource: 'SEC.gov',
            priceHistory: [
                { time: '00:00', yes: 0.36, no: 0.64 },
                { time: '04:00', yes: 0.35, no: 0.65 },
                { time: '08:00', yes: 0.35, no: 0.65 },
                { time: '12:00', yes: 0.34, no: 0.66 },
                { time: '16:00', yes: 0.34, no: 0.66 },
                { time: '20:00', yes: 0.34, no: 0.66 }
            ]
        },
        {
            id: 6,
            title: 'OpenAI выпустит GPT-5 в Q1 2026',
            category: 'Technology',
            yesPrice: 0.28,
            noPrice: 0.72,
            volume24h: 890000,
            totalVolume: 2340000,
            participants: 654,
            liquidity: 1200000,
            yieldAPY: 13.5,
            collateralYield: 16200,
            expiryDate: '2026-03-31',
            status: 'active',
            trend: 'up',
            change24h: 1.2,
            resolutionSource: 'OpenAI Blog',
            priceHistory: [
                { time: '00:00', yes: 0.27, no: 0.73 },
                { time: '04:00', yes: 0.27, no: 0.73 },
                { time: '08:00', yes: 0.27, no: 0.73 },
                { time: '12:00', yes: 0.28, no: 0.72 },
                { time: '16:00', yes: 0.28, no: 0.72 },
                { time: '20:00', yes: 0.28, no: 0.72 }
            ]
        },
        {
            id: 7,
            title: 'Solana достигнет $300 до конца Q1 2026',
            category: 'Crypto',
            yesPrice: 0.41,
            noPrice: 0.59,
            volume24h: 1340000,
            totalVolume: 3890000,
            participants: 876,
            liquidity: 1650000,
            yieldAPY: 16.8,
            collateralYield: 27720,
            expiryDate: '2026-03-31',
            status: 'active',
            trend: 'up',
            change24h: 4.2,
            resolutionSource: 'CoinGecko',
            priceHistory: [
                { time: '00:00', yes: 0.37, no: 0.63 },
                { time: '04:00', yes: 0.38, no: 0.62 },
                { time: '08:00', yes: 0.39, no: 0.61 },
                { time: '12:00', yes: 0.40, no: 0.60 },
                { time: '16:00', yes: 0.40, no: 0.60 },
                { time: '20:00', yes: 0.41, no: 0.59 }
            ]
        },
        {
            id: 8,
            title: 'Avalanche выпустит крупное обновление в феврале',
            category: 'Crypto',
            yesPrice: 0.62,
            noPrice: 0.38,
            volume24h: 980000,
            totalVolume: 2450000,
            participants: 543,
            liquidity: 1200000,
            yieldAPY: 13.2,
            collateralYield: 15840,
            expiryDate: '2026-02-28',
            status: 'active',
            trend: 'up',
            change24h: 2.8,
            resolutionSource: 'Avalanche Blog',
            priceHistory: [
                { time: '00:00', yes: 0.59, no: 0.41 },
                { time: '04:00', yes: 0.60, no: 0.40 },
                { time: '08:00', yes: 0.61, no: 0.39 },
                { time: '12:00', yes: 0.61, no: 0.39 },
                { time: '16:00', yes: 0.62, no: 0.38 },
                { time: '20:00', yes: 0.62, no: 0.38 }
            ]
        },
        {
            id: 9,
            title: 'Выборы в ЕС: правые партии получат большинство',
            category: 'Politics',
            yesPrice: 0.36,
            noPrice: 0.64,
            volume24h: 1670000,
            totalVolume: 5120000,
            participants: 1432,
            liquidity: 2340000,
            yieldAPY: 12.7,
            collateralYield: 29718,
            expiryDate: '2026-06-30',
            status: 'active',
            trend: 'down',
            change24h: -1.4,
            resolutionSource: 'EU Parliament',
            priceHistory: [
                { time: '00:00', yes: 0.37, no: 0.63 },
                { time: '04:00', yes: 0.37, no: 0.63 },
                { time: '08:00', yes: 0.37, no: 0.63 },
                { time: '12:00', yes: 0.36, no: 0.64 },
                { time: '16:00', yes: 0.36, no: 0.64 },
                { time: '20:00', yes: 0.36, no: 0.64 }
            ]
        },
        {
            id: 10,
            title: 'США введут тарифы на китайские EV до марта',
            category: 'Politics',
            yesPrice: 0.78,
            noPrice: 0.22,
            volume24h: 2230000,
            totalVolume: 6780000,
            participants: 1789,
            liquidity: 3100000,
            yieldAPY: 11.3,
            collateralYield: 35030,
            expiryDate: '2026-03-31',
            status: 'active',
            trend: 'up',
            change24h: 6.1,
            resolutionSource: 'USTR.gov',
            priceHistory: [
                { time: '00:00', yes: 0.72, no: 0.28 },
                { time: '04:00', yes: 0.74, no: 0.26 },
                { time: '08:00', yes: 0.75, no: 0.25 },
                { time: '12:00', yes: 0.76, no: 0.24 },
                { time: '16:00', yes: 0.77, no: 0.23 },
                { time: '20:00', yes: 0.78, no: 0.22 }
            ]
        },
        {
            id: 11,
            title: 'CFTC одобрит spot Bitcoin ETF опции',
            category: 'Regulation',
            yesPrice: 0.53,
            noPrice: 0.47,
            volume24h: 1450000,
            totalVolume: 4320000,
            participants: 1123,
            liquidity: 1980000,
            yieldAPY: 14.9,
            collateralYield: 29502,
            expiryDate: '2026-04-30',
            status: 'active',
            trend: 'up',
            change24h: 3.2,
            resolutionSource: 'CFTC.gov',
            priceHistory: [
                { time: '00:00', yes: 0.50, no: 0.50 },
                { time: '04:00', yes: 0.51, no: 0.49 },
                { time: '08:00', yes: 0.52, no: 0.48 },
                { time: '12:00', yes: 0.52, no: 0.48 },
                { time: '16:00', yes: 0.53, no: 0.47 },
                { time: '20:00', yes: 0.53, no: 0.47 }
            ]
        },
        {
            id: 12,
            title: 'MiCA регуляция вступит в силу в ЕС',
            category: 'Regulation',
            yesPrice: 0.89,
            noPrice: 0.11,
            volume24h: 890000,
            totalVolume: 2670000,
            participants: 654,
            liquidity: 1340000,
            yieldAPY: 10.4,
            collateralYield: 13936,
            expiryDate: '2026-06-30',
            status: 'active',
            trend: 'up',
            change24h: 1.8,
            resolutionSource: 'EU Official Journal',
            priceHistory: [
                { time: '00:00', yes: 0.87, no: 0.13 },
                { time: '04:00', yes: 0.88, no: 0.12 },
                { time: '08:00', yes: 0.88, no: 0.12 },
                { time: '12:00', yes: 0.89, no: 0.11 },
                { time: '16:00', yes: 0.89, no: 0.11 },
                { time: '20:00', yes: 0.89, no: 0.11 }
            ]
        },
        {
            id: 13,
            title: 'Apple выпустит AR очки в 2026',
            category: 'Technology',
            yesPrice: 0.19,
            noPrice: 0.81,
            volume24h: 1120000,
            totalVolume: 3340000,
            participants: 892,
            liquidity: 1560000,
            yieldAPY: 15.6,
            collateralYield: 24336,
            expiryDate: '2026-12-31',
            status: 'active',
            trend: 'down',
            change24h: -2.1,
            resolutionSource: 'Apple Press',
            priceHistory: [
                { time: '00:00', yes: 0.21, no: 0.79 },
                { time: '04:00', yes: 0.20, no: 0.80 },
                { time: '08:00', yes: 0.20, no: 0.80 },
                { time: '12:00', yes: 0.19, no: 0.81 },
                { time: '16:00', yes: 0.19, no: 0.81 },
                { time: '20:00', yes: 0.19, no: 0.81 }
            ]
        },
        {
            id: 14,
            title: 'Meta запустит рекламу в Threads до Q2',
            category: 'Technology',
            yesPrice: 0.71,
            noPrice: 0.29,
            volume24h: 1340000,
            totalVolume: 3920000,
            participants: 967,
            liquidity: 1780000,
            yieldAPY: 13.8,
            collateralYield: 24564,
            expiryDate: '2026-06-30',
            status: 'active',
            trend: 'up',
            change24h: 4.5,
            resolutionSource: 'Meta Newsroom',
            priceHistory: [
                { time: '00:00', yes: 0.66, no: 0.34 },
                { time: '04:00', yes: 0.68, no: 0.32 },
                { time: '08:00', yes: 0.69, no: 0.31 },
                { time: '12:00', yes: 0.70, no: 0.30 },
                { time: '16:00', yes: 0.71, no: 0.29 },
                { time: '20:00', yes: 0.71, no: 0.29 }
            ]
        },
        {
            id: 15,
            title: 'Google Gemini превзойдет GPT-4 в бенчмарках',
            category: 'Technology',
            yesPrice: 0.44,
            noPrice: 0.56,
            volume24h: 780000,
            totalVolume: 2230000,
            participants: 623,
            liquidity: 1120000,
            yieldAPY: 17.2,
            collateralYield: 19264,
            expiryDate: '2026-05-31',
            status: 'active',
            trend: 'up',
            change24h: 2.3,
            resolutionSource: 'MLPerf',
            priceHistory: [
                { time: '00:00', yes: 0.42, no: 0.58 },
                { time: '04:00', yes: 0.42, no: 0.58 },
                { time: '08:00', yes: 0.43, no: 0.57 },
                { time: '12:00', yes: 0.43, no: 0.57 },
                { time: '16:00', yes: 0.44, no: 0.56 },
                { time: '20:00', yes: 0.44, no: 0.56 }
            ]
        },
        {
            id: 16,
            title: 'Ripple выиграет дело против SEC окончательно',
            category: 'Regulation',
            yesPrice: 0.67,
            noPrice: 0.33,
            volume24h: 1890000,
            totalVolume: 5670000,
            participants: 1456,
            liquidity: 2450000,
            yieldAPY: 12.1,
            collateralYield: 29645,
            expiryDate: '2026-08-31',
            status: 'active',
            trend: 'up',
            change24h: 5.7,
            resolutionSource: 'PACER',
            priceHistory: [
                { time: '00:00', yes: 0.61, no: 0.39 },
                { time: '04:00', yes: 0.63, no: 0.37 },
                { time: '08:00', yes: 0.65, no: 0.35 },
                { time: '12:00', yes: 0.66, no: 0.34 },
                { time: '16:00', yes: 0.67, no: 0.33 },
                { time: '20:00', yes: 0.67, no: 0.33 }
            ]
        },
        {
            id: 17,
            title: 'Dogecoin получит крупный апгрейд протокола',
            category: 'Crypto',
            yesPrice: 0.31,
            noPrice: 0.69,
            volume24h: 670000,
            totalVolume: 1890000,
            participants: 521,
            liquidity: 890000,
            yieldAPY: 18.4,
            collateralYield: 16376,
            expiryDate: '2026-07-31',
            status: 'active',
            trend: 'down',
            change24h: -0.9,
            resolutionSource: 'Dogecoin Foundation',
            priceHistory: [
                { time: '00:00', yes: 0.32, no: 0.68 },
                { time: '04:00', yes: 0.32, no: 0.68 },
                { time: '08:00', yes: 0.31, no: 0.69 },
                { time: '12:00', yes: 0.31, no: 0.69 },
                { time: '16:00', yes: 0.31, no: 0.69 },
                { time: '20:00', yes: 0.31, no: 0.69 }
            ]
        },
        {
            id: 18,
            title: 'Китай снимет запрет на криптовалюты',
            category: 'Politics',
            yesPrice: 0.12,
            noPrice: 0.88,
            volume24h: 2340000,
            totalVolume: 7120000,
            participants: 2103,
            liquidity: 3450000,
            yieldAPY: 9.8,
            collateralYield: 33810,
            expiryDate: '2026-12-31',
            status: 'active',
            trend: 'up',
            change24h: 1.2,
            resolutionSource: 'PBOC',
            priceHistory: [
                { time: '00:00', yes: 0.11, no: 0.89 },
                { time: '04:00', yes: 0.11, no: 0.89 },
                { time: '08:00', yes: 0.11, no: 0.89 },
                { time: '12:00', yes: 0.12, no: 0.88 },
                { time: '16:00', yes: 0.12, no: 0.88 },
                { time: '20:00', yes: 0.12, no: 0.88 }
            ]
        },
        {
            id: 19,
            title: 'Nvidia представит новую архитектуру GPU',
            category: 'Technology',
            yesPrice: 0.83,
            noPrice: 0.17,
            volume24h: 1560000,
            totalVolume: 4680000,
            participants: 1234,
            liquidity: 2230000,
            yieldAPY: 11.7,
            collateralYield: 26091,
            expiryDate: '2026-03-31',
            status: 'active',
            trend: 'up',
            change24h: 3.4,
            resolutionSource: 'Nvidia News',
            priceHistory: [
                { time: '00:00', yes: 0.80, no: 0.20 },
                { time: '04:00', yes: 0.81, no: 0.19 },
                { time: '08:00', yes: 0.82, no: 0.18 },
                { time: '12:00', yes: 0.82, no: 0.18 },
                { time: '16:00', yes: 0.83, no: 0.17 },
                { time: '20:00', yes: 0.83, no: 0.17 }
            ]
        },
        {
            id: 20,
            title: 'Cardano запустит Hydra в mainnet',
            category: 'Crypto',
            yesPrice: 0.56,
            noPrice: 0.44,
            volume24h: 1120000,
            totalVolume: 3340000,
            participants: 789,
            liquidity: 1560000,
            yieldAPY: 14.3,
            collateralYield: 22308,
            expiryDate: '2026-05-31',
            status: 'active',
            trend: 'up',
            change24h: 4.8,
            resolutionSource: 'IOG Blog',
            priceHistory: [
                { time: '00:00', yes: 0.51, no: 0.49 },
                { time: '04:00', yes: 0.53, no: 0.47 },
                { time: '08:00', yes: 0.54, no: 0.46 },
                { time: '12:00', yes: 0.55, no: 0.45 },
                { time: '16:00', yes: 0.56, no: 0.44 },
                { time: '20:00', yes: 0.56, no: 0.44 }
            ]
        }
    ];

    const categories = [
        { id: 'all', label: 'Все', count: markets.length },
        { id: 'Crypto', label: 'Крипто', count: markets.filter(m => m.category === 'Crypto').length },
        { id: 'Politics', label: 'Политика', count: markets.filter(m => m.category === 'Politics').length },
        { id: 'Regulation', label: 'Регуляция', count: markets.filter(m => m.category === 'Regulation').length },
        { id: 'Technology', label: 'Технологии', count: markets.filter(m => m.category === 'Technology').length }
    ];

    const filteredMarkets = useMemo(() => {
        let filtered = markets;

        // Filter by category
        if (selectedCategory !== 'all') {
            filtered = filtered.filter(m => m.category === selectedCategory);
        }

        // Filter by search query
        if (searchQuery) {
            filtered = filtered.filter(m =>
                m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                m.category.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        // Sort markets
        const sorted = [...filtered].sort((a, b) => {
            let aValue = a[sortConfig.key];
            let bValue = b[sortConfig.key];

            // Handle special cases
            if (sortConfig.key === 'probability') {
                aValue = a.yesPrice;
                bValue = b.yesPrice;
            }

            if (sortConfig.direction === 'asc') {
                return aValue > bValue ? 1 : -1;
            } else {
                return aValue < bValue ? 1 : -1;
            }
        });

        return sorted;
    }, [selectedCategory, searchQuery, sortConfig]);

    const handleSort = (key) => {
        setSortConfig(prevConfig => ({
            key,
            direction: prevConfig.key === key && prevConfig.direction === 'desc' ? 'asc' : 'desc'
        }));
    };

    const platformStats = {
        totalVolume: 298456780,
        volume24h: 28645000,
        totalLiquidity: 36890000,
        totalYieldGenerated: 512340,
        activeMarkets: markets.length,
        totalParticipants: 21847,
        avgAPY: 13.8,
        feesCollected: 89530
    };

    const volumeHistory = [
        { date: '03 Jan', volume: 18.4 },
        { date: '04 Jan', volume: 21.2 },
        { date: '05 Jan', volume: 23.7 },
        { date: '06 Jan', volume: 24.8 },
        { date: '07 Jan', volume: 26.3 },
        { date: '08 Jan', volume: 27.1 },
        { date: '09 Jan', volume: 28.6 }
    ];

    const categoryDistribution = [
        { name: 'Crypto', value: 40, color: '#F3BA2F' },
        { name: 'Politics', value: 20, color: '#8B5CF6' },
        { name: 'Tech', value: 25, color: '#3B82F6' },
        { name: 'Regulation', value: 15, color: '#10B981' }
    ];

    const formatUSD = (value) => {
        if (value >= 1000000) return `$${(value / 1000000).toFixed(2)}M`;
        if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
        return `$${value.toFixed(2)}`;
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
            color: '#F1F5F9',
            fontFamily: "'Space Grotesk', 'Inter', -apple-system, sans-serif",
            padding: '2rem',
            position: 'relative',
            overflow: 'hidden'
        }}>
            {/* Animated background */}
            <div style={{
                position: 'fixed',
                top: '0',
                left: '0',
                right: '0',
                bottom: '0',
                opacity: 0.03,
                background: 'radial-gradient(circle at 20% 50%, #F3BA2F 0%, transparent 50%), radial-gradient(circle at 80% 50%, #8B5CF6 0%, transparent 50%)',
                animation: 'pulse 10s ease-in-out infinite',
                pointerEvents: 'none'
            }} />

            {/* Header */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                marginBottom: '2.5rem',
                animation: 'slideDown 0.6s ease-out'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.75rem' }}>
                    <div style={{
                        width: '48px',
                        height: '48px',
                        background: 'linear-gradient(135deg, #F3BA2F 0%, #E8A626 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 24px -8px rgba(243, 186, 47, 0.5)',
                        fontWeight: '900',
                        fontSize: '1.5rem'
                    }}>
                        P
                    </div>
                    <div>
                        <h1 style={{
                            fontSize: '2.5rem',
                            fontWeight: '800',
                            background: 'linear-gradient(135deg, #F3BA2F 0%, #FBBF24 50%, #F59E0B 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            marginBottom: '0.25rem',
                            letterSpacing: '-0.02em',
                            lineHeight: '1'
                        }}>
                            Predict.fun
                        </h1>
                        <p style={{
                            fontSize: '0.95rem',
                            color: '#94A3B8',
                            fontWeight: '500'
                        }}>
                            BNB Chain Prediction Market • Yield-Generating Collateral
                        </p>
                    </div>
                </div>
            </div>

            {/* Tabs Navigation */}
            <div style={{
                position: 'relative',
                zIndex: 1,
                display: 'flex',
                gap: '0.5rem',
                marginBottom: '2rem',
                borderBottom: '1px solid rgba(148, 163, 184, 0.1)',
                animation: 'slideDown 0.6s ease-out 0.1s backwards'
            }}>
                {[
                    { id: 'overview', label: 'Обзор', icon: Activity },
                    { id: 'markets', label: 'Рынки', icon: TrendingUp },
                    { id: 'analytics', label: 'Аналитика', icon: DollarSign }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        style={{
                            padding: '1rem 1.5rem',
                            background: 'transparent',
                            border: 'none',
                            borderBottom: activeTab === tab.id ? '2px solid #F3BA2F' : '2px solid transparent',
                            color: activeTab === tab.id ? '#F3BA2F' : '#94A3B8',
                            fontSize: '0.875rem',
                            fontWeight: '700',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                        }}
                        onMouseEnter={(e) => {
                            if (activeTab !== tab.id) {
                                e.target.style.color = '#F1F5F9';
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeTab !== tab.id) {
                                e.target.style.color = '#94A3B8';
                            }
                        }}
                    >
                        <tab.icon size={18} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Overview Tab */}
            {activeTab === 'overview' && (
                <div>
                    {/* Key Stats */}
                    <div style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                        gap: '1.25rem',
                        marginBottom: '2rem'
                    }}>
                        {[
                            {
                                label: 'Total Volume',
                                value: formatUSD(platformStats.totalVolume),
                                icon: Activity,
                                color: '#F3BA2F',
                                subtitle: `${formatUSD(platformStats.volume24h)} (24h)`,
                                trend: '+15.2%'
                            },
                            {
                                label: 'Total Liquidity',
                                value: formatUSD(platformStats.totalLiquidity),
                                icon: Wallet,
                                color: '#8B5CF6',
                                subtitle: 'USDT/USDC',
                                trend: '+8.4%'
                            },
                            {
                                label: 'Yield Generated',
                                value: formatUSD(platformStats.totalYieldGenerated),
                                icon: Zap,
                                color: '#10B981',
                                subtitle: `${platformStats.avgAPY}% avg APY`,
                                trend: '+24.1%'
                            },
                            {
                                label: 'Active Traders',
                                value: platformStats.totalParticipants.toLocaleString(),
                                icon: Users,
                                color: '#3B82F6',
                                subtitle: `${platformStats.activeMarkets} markets`,
                                trend: '+12.8%'
                            }
                        ].map((stat, idx) => (
                            <div key={idx} style={{
                                background: 'rgba(30, 41, 59, 0.6)',
                                backdropFilter: 'blur(16px)',
                                border: '1px solid rgba(148, 163, 184, 0.1)',
                                borderRadius: '16px',
                                padding: '1.5rem',
                                position: 'relative',
                                overflow: 'hidden',
                                animation: `fadeInUp 0.6s ease-out ${idx * 0.1}s backwards`,
                                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                cursor: 'pointer'
                            }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-6px) scale(1.02)';
                                    e.currentTarget.style.borderColor = stat.color;
                                    e.currentTarget.style.boxShadow = `0 24px 48px -12px ${stat.color}40`;
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                    e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}>
                                <div style={{
                                    position: 'absolute',
                                    top: '-30%',
                                    right: '-15%',
                                    width: '120px',
                                    height: '120px',
                                    background: `radial-gradient(circle, ${stat.color}15 0%, transparent 70%)`,
                                    pointerEvents: 'none'
                                }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <stat.icon size={28} color={stat.color} strokeWidth={2} />
                                    <span style={{
                                        fontSize: '0.75rem',
                                        fontWeight: '700',
                                        color: '#10B981',
                                        background: 'rgba(16, 185, 129, 0.1)',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '6px'
                                    }}>
                                        {stat.trend}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.875rem', color: '#94A3B8', marginBottom: '0.5rem', fontWeight: '500' }}>
                                    {stat.label}
                                </div>
                                <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#F1F5F9', marginBottom: '0.25rem' }}>
                                    {stat.value}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '500' }}>
                                    {stat.subtitle}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Charts Row */}
                    <div style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
                        gap: '1.5rem',
                        marginBottom: '2rem'
                    }}>
                        {/* Volume Chart */}
                        <div style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(16px)',
                            border: '1px solid rgba(148, 163, 184, 0.1)',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            animation: 'fadeInUp 0.6s ease-out 0.4s backwards'
                        }}>
                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: '700',
                                marginBottom: '1.5rem',
                                color: '#F1F5F9'
                            }}>
                                Объем торгов (7д)
                            </h3>
                            <ResponsiveContainer width="100%" height={200}>
                                <AreaChart data={volumeHistory}>
                                    <defs>
                                        <linearGradient id="volumeGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#F3BA2F" stopOpacity={0.4} />
                                            <stop offset="100%" stopColor="#F3BA2F" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis
                                        dataKey="date"
                                        stroke="#64748B"
                                        style={{ fontSize: '0.75rem', fontWeight: '600' }}
                                        axisLine={false}
                                        tickLine={false}
                                    />
                                    <YAxis
                                        stroke="#64748B"
                                        style={{ fontSize: '0.75rem', fontWeight: '600' }}
                                        axisLine={false}
                                        tickLine={false}
                                        tickFormatter={(value) => `$${value}M`}
                                    />
                                    <Tooltip
                                        contentStyle={{
                                            background: 'rgba(15, 23, 42, 0.95)',
                                            border: '1px solid rgba(243, 186, 47, 0.3)',
                                            borderRadius: '12px',
                                            color: '#F1F5F9',
                                            boxShadow: '0 12px 24px -8px rgba(0, 0, 0, 0.5)'
                                        }}
                                        formatter={(value) => [`$${value}M`, 'Volume']}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="volume"
                                        stroke="#F3BA2F"
                                        strokeWidth={3}
                                        fill="url(#volumeGradient)"
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Category Distribution */}
                        <div style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(16px)',
                            border: '1px solid rgba(148, 163, 184, 0.1)',
                            borderRadius: '16px',
                            padding: '1.5rem',
                            animation: 'fadeInUp 0.6s ease-out 0.5s backwards'
                        }}>
                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: '700',
                                marginBottom: '1.5rem',
                                color: '#F1F5F9'
                            }}>
                                Распределение по категориям
                            </h3>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <ResponsiveContainer width="50%" height={180}>
                                    <PieChart>
                                        <Pie
                                            data={categoryDistribution}
                                            cx="50%"
                                            cy="50%"
                                            innerRadius={50}
                                            outerRadius={80}
                                            paddingAngle={4}
                                            dataKey="value"
                                        >
                                            {categoryDistribution.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} />
                                            ))}
                                        </Pie>
                                    </PieChart>
                                </ResponsiveContainer>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                                    {categoryDistribution.map((cat, idx) => (
                                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{
                                                width: '12px',
                                                height: '12px',
                                                borderRadius: '3px',
                                                background: cat.color
                                            }} />
                                            <span style={{ fontSize: '0.875rem', color: '#94A3B8', fontWeight: '500' }}>
                                                {cat.name}
                                            </span>
                                            <span style={{ fontSize: '0.875rem', color: '#F1F5F9', fontWeight: '700' }}>
                                                {cat.value}%
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Filters */}
                    <div style={{
                        position: 'relative',
                        zIndex: 1,
                        display: 'flex',
                        gap: '0.75rem',
                        marginBottom: '1.5rem',
                        flexWrap: 'wrap',
                        animation: 'fadeInUp 0.6s ease-out 0.6s backwards'
                    }}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: selectedCategory === cat.id
                                        ? 'linear-gradient(135deg, #F3BA2F 0%, #E8A626 100%)'
                                        : 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid',
                                    borderColor: selectedCategory === cat.id ? '#F3BA2F' : 'rgba(148, 163, 184, 0.1)',
                                    borderRadius: '12px',
                                    color: selectedCategory === cat.id ? '#0F172A' : '#F1F5F9',
                                    fontSize: '0.875rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    whiteSpace: 'nowrap',
                                    boxShadow: selectedCategory === cat.id ? '0 8px 16px -4px rgba(243, 186, 47, 0.4)' : 'none'
                                }}
                                onMouseEnter={(e) => {
                                    if (selectedCategory !== cat.id) {
                                        e.target.style.borderColor = '#F3BA2F';
                                        e.target.style.background = 'rgba(243, 186, 47, 0.1)';
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (selectedCategory !== cat.id) {
                                        e.target.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                                        e.target.style.background = 'rgba(30, 41, 59, 0.6)';
                                    }
                                }}
                            >
                                {cat.label} ({cat.count})
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Markets Tab */}
            {activeTab === 'markets' && (
                <div>
                    {/* Search and Filters */}
                    <div style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        marginBottom: '1.5rem',
                        alignItems: 'center',
                        animation: 'fadeInUp 0.6s ease-out'
                    }}>
                        {/* Search */}
                        <div style={{ position: 'relative', flex: '1 1 300px' }}>
                            <Search size={20} style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#64748B'
                            }} />
                            <input
                                type="text"
                                placeholder="Поиск рынков..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.875rem 1rem 0.875rem 3rem',
                                    background: 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid rgba(148, 163, 184, 0.1)',
                                    borderRadius: '12px',
                                    color: '#F1F5F9',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    transition: 'all 0.3s ease'
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = '#F3BA2F';
                                    e.target.style.boxShadow = '0 0 0 3px rgba(243, 186, 47, 0.1)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            />
                        </div>

                        {/* View Mode Toggle */}
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button
                                onClick={() => setViewMode('grid')}
                                style={{
                                    padding: '0.875rem 1rem',
                                    background: viewMode === 'grid' ? 'rgba(243, 186, 47, 0.15)' : 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid',
                                    borderColor: viewMode === 'grid' ? '#F3BA2F' : 'rgba(148, 163, 184, 0.1)',
                                    borderRadius: '12px',
                                    color: viewMode === 'grid' ? '#F3BA2F' : '#94A3B8',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <Grid size={20} />
                            </button>
                            <button
                                onClick={() => setViewMode('table')}
                                style={{
                                    padding: '0.875rem 1rem',
                                    background: viewMode === 'table' ? 'rgba(243, 186, 47, 0.15)' : 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid',
                                    borderColor: viewMode === 'table' ? '#F3BA2F' : 'rgba(148, 163, 184, 0.1)',
                                    borderRadius: '12px',
                                    color: viewMode === 'table' ? '#F3BA2F' : '#94A3B8',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <List size={20} />
                            </button>
                        </div>

                        {/* Sort Select */}
                        <select
                            value={sortConfig.key}
                            onChange={(e) => handleSort(e.target.value)}
                            style={{
                                padding: '0.875rem 1rem',
                                background: 'rgba(30, 41, 59, 0.6)',
                                border: '1px solid rgba(148, 163, 184, 0.1)',
                                borderRadius: '12px',
                                color: '#F1F5F9',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                cursor: 'pointer',
                                outline: 'none'
                            }}
                        >
                            <option value="volume24h">По объёму 24ч</option>
                            <option value="totalVolume">По общему объёму</option>
                            <option value="liquidity">По ликвидности</option>
                            <option value="yieldAPY">По APY</option>
                            <option value="probability">По вероятности</option>
                            <option value="participants">По участникам</option>
                        </select>
                    </div>

                    {/* Category Filters */}
                    <div style={{
                        display: 'flex',
                        gap: '0.75rem',
                        marginBottom: '1.5rem',
                        flexWrap: 'wrap'
                    }}>
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: selectedCategory === cat.id
                                        ? 'linear-gradient(135deg, #F3BA2F 0%, #E8A626 100%)'
                                        : 'rgba(30, 41, 59, 0.6)',
                                    border: '1px solid',
                                    borderColor: selectedCategory === cat.id ? '#F3BA2F' : 'rgba(148, 163, 184, 0.1)',
                                    borderRadius: '12px',
                                    color: selectedCategory === cat.id ? '#0F172A' : '#F1F5F9',
                                    fontSize: '0.875rem',
                                    fontWeight: '700',
                                    cursor: 'pointer',
                                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                    whiteSpace: 'nowrap',
                                    boxShadow: selectedCategory === cat.id ? '0 8px 16px -4px rgba(243, 186, 47, 0.4)' : 'none'
                                }}
                            >
                                {cat.label} ({cat.count})
                            </button>
                        ))}
                    </div>

                    {/* Table View */}
                    {viewMode === 'table' && (
                        <div style={{
                            background: 'rgba(30, 41, 59, 0.6)',
                            backdropFilter: 'blur(16px)',
                            border: '1px solid rgba(148, 163, 184, 0.1)',
                            borderRadius: '16px',
                            overflow: 'hidden',
                            animation: 'fadeInUp 0.6s ease-out 0.2s backwards'
                        }}>
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{
                                    width: '100%',
                                    borderCollapse: 'collapse'
                                }}>
                                    <thead>
                                        <tr style={{
                                            background: 'rgba(15, 23, 42, 0.5)',
                                            borderBottom: '1px solid rgba(148, 163, 184, 0.1)'
                                        }}>
                                            {[
                                                { key: 'title', label: 'Событие' },
                                                { key: 'category', label: 'Категория' },
                                                { key: 'probability', label: 'YES Цена' },
                                                { key: 'volume24h', label: 'Объём 24ч' },
                                                { key: 'liquidity', label: 'Ликвидность' },
                                                { key: 'yieldAPY', label: 'APY' },
                                                { key: 'participants', label: 'Участники' },
                                                { key: 'expiryDate', label: 'Закрытие' }
                                            ].map(column => (
                                                <th
                                                    key={column.key}
                                                    onClick={() => handleSort(column.key)}
                                                    style={{
                                                        padding: '1rem',
                                                        textAlign: 'left',
                                                        fontSize: '0.75rem',
                                                        fontWeight: '700',
                                                        color: '#94A3B8',
                                                        textTransform: 'uppercase',
                                                        letterSpacing: '0.05em',
                                                        cursor: 'pointer',
                                                        userSelect: 'none',
                                                        transition: 'color 0.3s ease'
                                                    }}
                                                    onMouseEnter={(e) => e.target.style.color = '#F3BA2F'}
                                                    onMouseLeave={(e) => e.target.style.color = '#94A3B8'}
                                                >
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                        {column.label}
                                                        {sortConfig.key === column.key && (
                                                            sortConfig.direction === 'desc' ? <ChevronDown size={14} /> : <ChevronUp size={14} />
                                                        )}
                                                    </div>
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredMarkets.map((market, idx) => (
                                            <tr
                                                key={market.id}
                                                style={{
                                                    borderBottom: '1px solid rgba(148, 163, 184, 0.05)',
                                                    transition: 'background 0.3s ease',
                                                    cursor: 'pointer',
                                                    animation: `fadeInUp 0.4s ease-out ${idx * 0.03}s backwards`
                                                }}
                                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(243, 186, 47, 0.05)'}
                                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                            >
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ maxWidth: '300px' }}>
                                                        <div style={{
                                                            fontSize: '0.875rem',
                                                            fontWeight: '600',
                                                            color: '#F1F5F9',
                                                            marginBottom: '0.25rem',
                                                            lineHeight: '1.3'
                                                        }}>
                                                            {market.title}
                                                        </div>
                                                        <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                                                            {market.resolutionSource}
                                                        </div>
                                                    </div>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <span style={{
                                                        fontSize: '0.75rem',
                                                        fontWeight: '700',
                                                        color: '#F3BA2F',
                                                        background: 'rgba(243, 186, 47, 0.1)',
                                                        padding: '0.375rem 0.75rem',
                                                        borderRadius: '6px'
                                                    }}>
                                                        {market.category}
                                                    </span>
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                                                        <span style={{ fontSize: '1rem', fontWeight: '700', color: '#10B981' }}>
                                                            ${market.yesPrice.toFixed(2)}
                                                        </span>
                                                        <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                                                            {(market.yesPrice * 100).toFixed(0)}%
                                                        </span>
                                                    </div>
                                                </td>
                                                <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: '600', color: '#F1F5F9' }}>
                                                    {formatUSD(market.volume24h)}
                                                </td>
                                                <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: '600', color: '#F1F5F9' }}>
                                                    {formatUSD(market.liquidity)}
                                                </td>
                                                <td style={{ padding: '1rem' }}>
                                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem' }}>
                                                        <Zap size={14} color="#10B981" fill="#10B981" />
                                                        <span style={{ fontSize: '0.875rem', fontWeight: '700', color: '#10B981' }}>
                                                            {market.yieldAPY}%
                                                        </span>
                                                    </div>
                                                </td>
                                                <td style={{ padding: '1rem', fontSize: '0.875rem', fontWeight: '600', color: '#F1F5F9' }}>
                                                    {market.participants.toLocaleString()}
                                                </td>
                                                <td style={{ padding: '1rem', fontSize: '0.75rem', color: '#64748B' }}>
                                                    {market.expiryDate}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}

                    {/* Grid View */}
                    {viewMode === 'grid' && (
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(480px, 1fr))',
                            gap: '1.5rem'
                        }}>
                            {filteredMarkets.map((market, idx) => (
                                <div
                                    key={market.id}
                                    style={{
                                        background: 'rgba(30, 41, 59, 0.6)',
                                        backdropFilter: 'blur(16px)',
                                        border: '1px solid rgba(148, 163, 184, 0.1)',
                                        borderRadius: '16px',
                                        padding: '1.5rem',
                                        position: 'relative',
                                        overflow: 'hidden',
                                        animation: `fadeInUp 0.6s ease-out ${idx * 0.05}s backwards`,
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        cursor: 'pointer'
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.transform = 'translateY(-6px) scale(1.01)';
                                        e.currentTarget.style.borderColor = '#F3BA2F';
                                        e.currentTarget.style.boxShadow = '0 24px 48px -12px rgba(243, 186, 47, 0.3)';
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.transform = 'translateY(0) scale(1)';
                                        e.currentTarget.style.borderColor = 'rgba(148, 163, 184, 0.1)';
                                        e.currentTarget.style.boxShadow = 'none';
                                    }}
                                >
                                    {/* Same card content as before */}
                                    <div style={{
                                        position: 'absolute',
                                        top: '1rem',
                                        right: '1rem',
                                        background: 'rgba(16, 185, 129, 0.15)',
                                        border: '1px solid rgba(16, 185, 129, 0.3)',
                                        padding: '0.375rem 0.75rem',
                                        borderRadius: '8px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.375rem',
                                        backdropFilter: 'blur(8px)'
                                    }}>
                                        <Zap size={14} color="#10B981" fill="#10B981" />
                                        <span style={{ fontSize: '0.75rem', fontWeight: '700', color: '#10B981' }}>
                                            {market.yieldAPY}% APY
                                        </span>
                                    </div>

                                    <div style={{ marginBottom: '1.25rem', paddingRight: '120px' }}>
                                        <div style={{
                                            fontSize: '0.75rem',
                                            fontWeight: '700',
                                            textTransform: 'uppercase',
                                            letterSpacing: '0.05em',
                                            color: '#F3BA2F',
                                            marginBottom: '0.5rem'
                                        }}>
                                            {market.category}
                                        </div>
                                        <h3 style={{
                                            fontSize: '1.1rem',
                                            fontWeight: '600',
                                            color: '#F1F5F9',
                                            lineHeight: '1.4',
                                            marginBottom: '0.75rem'
                                        }}>
                                            {market.title}
                                        </h3>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                            <Clock size={14} color="#64748B" />
                                            <span style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '500' }}>
                                                Закрытие: {market.expiryDate}
                                            </span>
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: '1fr 1fr',
                                        gap: '1rem',
                                        marginBottom: '1.25rem'
                                    }}>
                                        <div style={{
                                            background: 'rgba(16, 185, 129, 0.1)',
                                            border: '1px solid rgba(16, 185, 129, 0.2)',
                                            borderRadius: '12px',
                                            padding: '1rem',
                                            transition: 'all 0.3s ease'
                                        }}>
                                            <div style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: '700', marginBottom: '0.5rem' }}>
                                                YES
                                            </div>
                                            <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#10B981' }}>
                                                ${market.yesPrice.toFixed(2)}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '500', marginTop: '0.25rem' }}>
                                                {(market.yesPrice * 100).toFixed(0)}% вероятность
                                            </div>
                                        </div>

                                        <div style={{
                                            background: 'rgba(239, 68, 68, 0.1)',
                                            border: '1px solid rgba(239, 68, 68, 0.2)',
                                            borderRadius: '12px',
                                            padding: '1rem',
                                            transition: 'all 0.3s ease'
                                        }}>
                                            <div style={{ fontSize: '0.75rem', color: '#EF4444', fontWeight: '700', marginBottom: '0.5rem' }}>
                                                NO
                                            </div>
                                            <div style={{ fontSize: '1.75rem', fontWeight: '800', color: '#EF4444' }}>
                                                ${market.noPrice.toFixed(2)}
                                            </div>
                                            <div style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: '500', marginTop: '0.25rem' }}>
                                                {(market.noPrice * 100).toFixed(0)}% вероятность
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{ height: '80px', marginBottom: '1.25rem' }}>
                                        <ResponsiveContainer width="100%" height="100%">
                                            <LineChart data={market.priceHistory}>
                                                <Line
                                                    type="monotone"
                                                    dataKey="yes"
                                                    stroke="#10B981"
                                                    strokeWidth={2.5}
                                                    dot={false}
                                                />
                                                <Line
                                                    type="monotone"
                                                    dataKey="no"
                                                    stroke="#EF4444"
                                                    strokeWidth={2.5}
                                                    dot={false}
                                                />
                                                <Tooltip
                                                    contentStyle={{
                                                        background: 'rgba(15, 23, 42, 0.95)',
                                                        border: '1px solid rgba(148, 163, 184, 0.2)',
                                                        borderRadius: '8px',
                                                        color: '#F1F5F9',
                                                        fontSize: '0.75rem',
                                                        fontWeight: '600'
                                                    }}
                                                    formatter={(value) => `$${value.toFixed(2)}`}
                                                />
                                            </LineChart>
                                        </ResponsiveContainer>
                                    </div>

                                    <div style={{
                                        display: 'grid',
                                        gridTemplateColumns: 'repeat(2, 1fr)',
                                        gap: '1rem',
                                        paddingTop: '1rem',
                                        borderTop: '1px solid rgba(148, 163, 184, 0.1)',
                                        marginBottom: '1rem'
                                    }}>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#64748B', marginBottom: '0.25rem', fontWeight: '600' }}>
                                                Объем 24ч
                                            </div>
                                            <div style={{ fontSize: '1rem', fontWeight: '700', color: '#F1F5F9' }}>
                                                {formatUSD(market.volume24h)}
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#64748B', marginBottom: '0.25rem', fontWeight: '600' }}>
                                                Ликвидность
                                            </div>
                                            <div style={{ fontSize: '1rem', fontWeight: '700', color: '#F1F5F9' }}>
                                                {formatUSD(market.liquidity)}
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#64748B', marginBottom: '0.25rem', fontWeight: '600' }}>
                                                Участников
                                            </div>
                                            <div style={{ fontSize: '1rem', fontWeight: '700', color: '#F1F5F9' }}>
                                                {market.participants.toLocaleString()}
                                            </div>
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '0.7rem', color: '#64748B', marginBottom: '0.25rem', fontWeight: '600' }}>
                                                Yield заработан
                                            </div>
                                            <div style={{ fontSize: '1rem', fontWeight: '700', color: '#10B981' }}>
                                                {formatUSD(market.collateralYield)}
                                            </div>
                                        </div>
                                    </div>

                                    <div style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.75rem',
                                        background: 'rgba(15, 23, 42, 0.5)',
                                        borderRadius: '8px',
                                        marginBottom: '1rem'
                                    }}>
                                        <Shield size={16} color="#8B5CF6" />
                                        <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontWeight: '500' }}>
                                            Источник: {market.resolutionSource}
                                        </span>
                                    </div>

                                    <button style={{
                                        width: '100%',
                                        padding: '1rem',
                                        background: 'linear-gradient(135deg, #F3BA2F 0%, #E8A626 100%)',
                                        border: 'none',
                                        borderRadius: '12px',
                                        color: '#0F172A',
                                        fontSize: '0.875rem',
                                        fontWeight: '800',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        gap: '0.5rem',
                                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                                        boxShadow: '0 4px 12px -4px rgba(243, 186, 47, 0.5)'
                                    }}>
                                        Торговать
                                        <ArrowUpRight size={18} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
                <div style={{
                    background: 'rgba(30, 41, 59, 0.6)',
                    backdropFilter: 'blur(16px)',
                    border: '1px solid rgba(148, 163, 184, 0.1)',
                    borderRadius: '16px',
                    padding: '3rem',
                    textAlign: 'center',
                    animation: 'fadeInUp 0.6s ease-out'
                }}>
                    <Activity size={64} color="#F3BA2F" style={{ marginBottom: '1rem', opacity: 0.5 }} />
                    <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#F1F5F9', marginBottom: '0.5rem' }}>
                        Раздел в разработке
                    </h3>
                    <p style={{ fontSize: '1rem', color: '#94A3B8' }}>
                        Здесь будет продвинутая аналитика и графики
                    </p>
                </div>
            )}

            {/* CSS Animations */}
            <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.03;
          }
          50% {
            opacity: 0.06;
          }
        }

        * {
          box-sizing: border-box;
        }
      `}</style>
        </div>
    );
};

export default PredictFunDashboard;