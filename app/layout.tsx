import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'SealTRPG Tools - 海豹跑团工具集',
    description: '专业的TRPG工具集合，包含骰子、角色卡、故事生成器等实用工具',
    keywords: 'TRPG, 跑团, 骰子, 角色卡, 故事生成器, 桌面角色扮演',
    authors: [{ name: 'SealTRPG Team' }],
    openGraph: {
        title: 'SealTRPG Tools',
        description: '专业的TRPG工具集合',
        type: 'website',
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="zh-CN">
            <body className="font-cinzel">
                {children}
            </body>
        </html>
    )
}
