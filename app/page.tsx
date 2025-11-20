'use client'

import { Search, Menu, Folder, Lock, FileText, MessageSquare, PieChart, Bookmark, Euro, Bell, CreditCard, Settings, BookOpen, Megaphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import Link from 'next/link'

const categories = [
  {
    icon: BookOpen,
    title: 'Getting Started',
    authors: 3,
    articles: 4,
  },
  {
    icon: Megaphone,
    title: 'Protect Yourself From Potential Scams',
    authors: 1,
    articles: 1,
  },
  {
    icon: Folder,
    title: 'General',
    authors: 4,
    articles: 11,
  },
  {
    icon: Settings,
    title: 'Connecting Your Exchange Accounts and Wallets',
    authors: 4,
    articles: 41,
  },
  {
    icon: FileText,
    title: 'Using Portfolio',
    authors: 4,
    articles: 26,
  },
  {
    icon: Folder,
    title: 'Common Questions',
    authors: 3,
    articles: 13,
  },
  {
    icon: Lock,
    title: 'Tracking Your DeFi Assets With CoinStats',
    authors: 1,
    articles: 2,
  },
  {
    icon: PieChart,
    title: 'Portfolio Analytics',
    authors: 2,
    articles: 4,
  },
  {
    icon: Bookmark,
    title: 'Earn On CoinStats',
    authors: 1,
    articles: 1,
  },
  {
    icon: Euro,
    title: 'Swap on CoinStats',
    authors: 2,
    articles: 6,
  },
  {
    icon: FileText,
    title: 'Crypto Tax Reporting',
    authors: 1,
    articles: 1,
  },
  {
    icon: Bell,
    title: 'Notifications and Alerts',
    authors: 1,
    articles: 5,
  },
  {
    icon: CreditCard,
    title: 'Subscriptions and Billing',
    authors: 2,
    articles: 11,
  },
  {
    icon: Settings,
    title: 'Account Personalization',
    authors: 1,
    articles: 11,
  },
  {
    icon: Lock,
    title: 'Security and Privacy',
    authors: 1,
    articles: 1,
  },
  {
    icon: MessageSquare,
    title: 'Who We Are and How to Reach Us',
    authors: 3,
    articles: 4,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-slate-950 text-white">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600">
                <PieChart className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-semibold">CoinStats</span>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:bg-slate-800">
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          <div className="mt-12 text-center">
            <h1 className="text-3xl font-bold text-balance">
              Advice and answers from the CoinStats Team
            </h1>
          </div>

          <div className="mt-8 pb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <Input
                type="text"
                placeholder="Search for articles..."
                className="h-14 bg-slate-800 border-0 pl-12 text-base text-white placeholder:text-slate-400 focus-visible:ring-slate-700"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Categories Grid */}
      <main className="mx-auto max-w-5xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-1">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <button
                key={category.title}
                className="group rounded-xl border bg-card p-6 text-left transition-all hover:shadow-lg hover:border-slate-300"
              >
                <div className="flex items-start gap-4">
                  <div className="rounded-lg bg-slate-100 p-3 group-hover:bg-slate-200 transition-colors">
                    <Icon className="h-6 w-6 text-slate-900" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-xl font-semibold text-foreground mb-3 text-balance">
                      {category.title}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Avatar className="h-6 w-6">
                        <AvatarImage src="/placeholder.svg?height=24&width=24" />
                        <AvatarFallback>A</AvatarFallback>
                      </Avatar>
                      <span>
                        {category.authors} {category.authors === 1 ? 'author' : 'authors'} • {category.articles}{' '}
                        {category.articles === 1 ? 'article' : 'articles'}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background py-12">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <div className="mb-8 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-amber-500 to-orange-600">
              <PieChart className="h-8 w-8 text-white" />
            </div>
          </div>
          <h2 className="mb-6 text-3xl font-light text-muted-foreground">CoinStats</h2>
          <div className="mb-6 space-y-2">
            <Link href="#" className="block text-sm text-muted-foreground hover:text-foreground">
              Download CoinStats for iOS
            </Link>
            <Link href="#" className="block text-sm text-muted-foreground hover:text-foreground">
              Download CoinStats for Android
            </Link>
          </div>
          <div className="flex justify-center gap-4 mb-8">
            <Button variant="ghost" size="icon" className="rounded-full">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </Button>
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MessageSquare className="h-4 w-4" />
            <span>We run on Intercom</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
