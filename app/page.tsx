'use client'

import { useState, useEffect } from 'react'
import { Dice6, Mail, Github, ExternalLink, ChevronUp, ChevronDown } from 'lucide-react'

// 打字机效果组件
function TypewriterText({ texts, className }: { texts: string[], className: string }) {
    const [currentTextIndex, setCurrentTextIndex] = useState(0)
    const [currentText, setCurrentText] = useState('')
    const [isDeleting, setIsDeleting] = useState(false)
    const [isWaiting, setIsWaiting] = useState(false)

    useEffect(() => {
        const currentFullText = texts[currentTextIndex]

        if (isWaiting) {
            const timer = setTimeout(() => {
                setIsWaiting(false)
                setIsDeleting(true)
            }, 3000) // 停留3秒
            return () => clearTimeout(timer)
        }

        const timer = setTimeout(() => {
            if (!isDeleting) {
                // 打字效果
                if (currentText.length < currentFullText.length) {
                    setCurrentText(currentFullText.slice(0, currentText.length + 1))
                } else {
                    setIsWaiting(true)
                }
            } else {
                // 删除效果
                if (currentText.length > 0) {
                    setCurrentText(currentText.slice(0, -1))
                } else {
                    setIsDeleting(false)
                    setCurrentTextIndex((prev) => (prev + 1) % texts.length)
                }
            }
        }, isDeleting ? 60 : 100) // 删除比打字快一些

        return () => clearTimeout(timer)
    }, [currentText, currentTextIndex, isDeleting, isWaiting, texts])

    return (
        <span className={className}>
            {currentText}
            <span className="animate-pulse">|</span>
        </span>
    )
}

export default function PortalPage() {
    const [currentPage, setCurrentPage] = useState(0)
    const [hoveredCard, setHoveredCard] = useState<string | null>(null)
    const [isScrolling, setIsScrolling] = useState(false)

    // 打字机效果的文本数组
    const typewriterTexts = [
        "你想要的跑团工具，这里都有。",
        "你的冒险，值得流畅而精彩！",
        "用海豹文具，享海豹人生~"
    ]

    const tools = [
        {
            id: 'dice',
            title: '海豹骰子',
            subtitle: 'GoodDice',
            description: '实时多人掷骰工具',
            icon: Dice6,
            status: 'available',
            link: 'https://dice.sealtrpg.online',
            color: 'from-purple-500 to-blue-500'
        }
    ]

    const getStatusText = (status: string) => {
        switch (status) {
            case 'available':
                return { text: '可用', class: 'text-green-400' }
            case 'coming-soon':
                return { text: '即将推出', class: 'text-gold-400' }
            default:
                return { text: '开发中', class: 'text-gray-400' }
        }
    }

    // 处理滚动事件
    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (isScrolling) return

            e.preventDefault()
            setIsScrolling(true)

            if (e.deltaY > 0 && currentPage < 2) {
                setCurrentPage(prev => prev + 1)
            } else if (e.deltaY < 0 && currentPage > 0) {
                setCurrentPage(prev => prev - 1)
            }

            setTimeout(() => setIsScrolling(false), 1000)
        }

        const handleKeyDown = (e: KeyboardEvent) => {
            if (isScrolling) return

            if (e.key === 'ArrowDown' && currentPage < 2) {
                e.preventDefault()
                setIsScrolling(true)
                setCurrentPage(prev => prev + 1)
                setTimeout(() => setIsScrolling(false), 1000)
            } else if (e.key === 'ArrowUp' && currentPage > 0) {
                e.preventDefault()
                setIsScrolling(true)
                setCurrentPage(prev => prev - 1)
                setTimeout(() => setIsScrolling(false), 1000)
            }
        }

        window.addEventListener('wheel', handleWheel, { passive: false })
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('wheel', handleWheel)
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [currentPage, isScrolling])

    const scrollToPage = (page: number) => {
        if (isScrolling) return
        setIsScrolling(true)
        setCurrentPage(page)
        setTimeout(() => setIsScrolling(false), 1000)
    }

    return (
        <div className="h-screen relative overflow-hidden">
            {/* 背景装饰 */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 w-80 h-80 bg-deep-violet-500/20 rounded-full blur-3xl animate-float"></div>
                <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gold-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-glow"></div>
            </div>

            {/* 页面容器 */}
            <div className="relative z-10 h-full">
                {/* 第一页 - 首页 */}
                <div
                    className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${currentPage === 0 ? 'translate-y-0' : currentPage > 0 ? '-translate-y-full' : 'translate-y-full'
                        }`}
                >
                    <div className="h-full flex items-center justify-center px-4">
                        <div className="text-center max-w-4xl mx-auto">
                            <div className="mb-8">
                                <div className="text-8xl md:text-9xl mb-6 animate-float">
                                    🦭
                                </div>
                                <h1 className="text-6xl md:text-8xl font-bold text-glow mb-4">
                                    SealTRPG
                                </h1>
                                <h2 className="text-2xl md:text-3xl gold-text mb-6">
                                    海豹的跑团文具站
                                </h2>
                                <div className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed min-h-[3rem] flex items-center justify-center">
                                    <TypewriterText
                                        texts={typewriterTexts}
                                        className="text-center"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 第二页 - 工具集 */}
                <div
                    className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${currentPage === 1 ? 'translate-y-0' : currentPage > 1 ? '-translate-y-full' : 'translate-y-full'
                        }`}
                >
                    <div className="h-full flex items-center justify-center px-4">
                        <div className="max-w-6xl mx-auto w-full">
                            <h2 className="text-4xl font-bold text-center mb-16 text-glow">
                                工具集合
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {tools.map((tool) => {
                                    const Icon = tool.icon
                                    const status = getStatusText(tool.status)

                                    return (
                                        <div
                                            key={tool.id}
                                            className="glass-card glow-hover group cursor-pointer"
                                            onMouseEnter={() => setHoveredCard(tool.id)}
                                            onMouseLeave={() => setHoveredCard(null)}
                                            onClick={() => tool.status === 'available' && window.open(tool.link, '_blank')}
                                        >
                                            <div className="text-center">
                                                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${tool.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                                                    <Icon className="w-8 h-8 text-white" />
                                                </div>

                                                <h3 className="text-2xl font-bold mb-2 text-glow">
                                                    {tool.title}
                                                </h3>

                                                <p className="text-gold-400 mb-4 font-medium">
                                                    {tool.subtitle}
                                                </p>

                                                <p className="text-white/70 mb-6 leading-relaxed">
                                                    {tool.description}
                                                </p>

                                                <div className="flex items-center justify-between">
                                                    <span className={`text-sm font-medium ${status.class}`}>
                                                        {status.text}
                                                    </span>

                                                    {tool.status === 'available' && (
                                                        <ExternalLink className="w-5 h-5 text-gold-400 group-hover:text-gold-300 transition-colors" />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* 第三页 - 联系我们 */}
                <div
                    className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${currentPage === 2 ? 'translate-y-0' : currentPage < 2 ? 'translate-y-full' : '-translate-y-full'
                        }`}
                >
                    <div className="h-full flex items-center justify-center px-4">
                        <div className="max-w-4xl mx-auto text-center">
                            <h2 className="text-4xl font-bold mb-16 text-glow">
                                联系我们
                            </h2>

                            <div className="glass-card max-w-2xl mx-auto">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <a
                                        href="mailto:seal.trpg@gmail.com"
                                        className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                                    >
                                        <Mail className="w-6 h-6 text-gold-400 group-hover:text-gold-300" />
                                        <span className="text-lg font-medium">seal.trpg@gmail.com</span>
                                    </a>

                                    <a
                                        href="https://github.com/ZhangYantao12138/GoodDice"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center gap-3 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all duration-300 group"
                                    >
                                        <Github className="w-6 h-6 text-gold-400 group-hover:text-gold-300" />
                                        <span className="text-lg font-medium">GitHub</span>
                                    </a>
                                </div>
                            </div>

                            <div className="mt-12">
                                <p className="text-white/60 mb-4">
                                    © 2025 SealTRPG.
                                </p>
                                <p className="text-white/40 text-sm">
                                    为桌面角色扮演游戏玩家打造的工具集
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 导航指引 */}
            <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-20 flex flex-col gap-4">
                {currentPage > 0 && (
                    <button
                        onClick={() => scrollToPage(currentPage - 1)}
                        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group"
                        title="上一页"
                    >
                        <ChevronUp className="w-6 h-6 text-gold-400 group-hover:text-gold-300" />
                    </button>
                )}

                {currentPage < 2 && (
                    <button
                        onClick={() => scrollToPage(currentPage + 1)}
                        className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all duration-300 group"
                        title="下一页"
                    >
                        <ChevronDown className="w-6 h-6 text-gold-400 group-hover:text-gold-300" />
                    </button>
                )}
            </div>

            {/* 页面指示器 */}
            <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex gap-3">
                {[0, 1, 2].map((page) => (
                    <button
                        key={page}
                        onClick={() => scrollToPage(page)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${currentPage === page
                            ? 'bg-gold-400 scale-125'
                            : 'bg-white/30 hover:bg-white/50'
                            }`}
                        title={`第 ${page + 1} 页`}
                    />
                ))}
            </div>

            {/* 滚动提示 */}
            {currentPage === 0 && (
                <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 z-20 text-center">
                    <div className="text-white/60 text-sm mb-2">滚动或使用方向键浏览</div>
                    <ChevronDown className="w-6 h-6 text-gold-400 mx-auto animate-bounce" />
                </div>
            )}
        </div>
    )
}
