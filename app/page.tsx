"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { addUserToNotion } from "@/lib/notion"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Building2,
  Ruler,
  Users,
  CheckCircle,
  ArrowRight,
  Instagram,
  Globe,
  Home,
  Palette,
  DollarSign,
  Clock,
  Star,
} from "lucide-react"

export default function InteriorOnLanding() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    timing: "",
    budget: "",
    family: "",
    priority: "",
    experience: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      console.log("Form submitted:", formData)
      await addUserToNotion(formData)
      console.log("Successfully saved to Notion!")
      setIsSubmitted(true)
    } catch (error) {
      console.error("Failed to save to Notion:", error)
      alert(`노션 저장 실패: ${(error as Error).message}`)
    }
  }

  const scrollToForm = () => {
    document.getElementById("formSection")?.scrollIntoView({ behavior: "smooth" })
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="p-8">
            <div className="text-6xl mb-4">🎉</div>
            <h2 className="text-2xl font-bold mb-4">웨이팅 리스트 등록 완료!</h2>
            <p className="text-gray-600 mb-6">출시되면 가장 먼저 알려드릴게요.</p>
            <div className="space-y-3">
              <Button className="w-full bg-transparent" variant="outline">
                우리 아파트 스타일 먼저 보기
              </Button>
              <div className="flex justify-center space-x-4">
                <Button size="sm" variant="ghost">
                  <Instagram className="w-4 h-4 mr-2" />
                  공유하기
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">I</span>
              </div>
              <span className="text-xl font-bold text-gray-900">InteriorON</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#service" className="text-gray-600 hover:text-red-500 transition-colors font-medium">
                서비스 소개
              </a>
              <a href="#portfolio" className="text-gray-600 hover:text-red-500 transition-colors font-medium">
                포트폴리오
              </a>
              <a href="#process" className="text-gray-600 hover:text-red-500 transition-colors font-medium">
                이용방법
              </a>
              <Button 
                size="sm" 
                className="bg-red-500 hover:bg-red-600 text-white"
                onClick={scrollToForm}
              >
                웨이팅리스트 등록
              </Button>
            </nav>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button size="sm" variant="ghost">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: "url('/interior-bg.jpg')"
          }}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-white font-gowun">
              우리 아파트에 어울리는 인테리어, <span className="text-red-400">딱 찾아드립니다.</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-100 mb-8 leading-relaxed font-gowun">
              내 집 구조에 딱 맞는 시공 사례,
              <br />
              시공자의 철학까지 담긴 공간을 만나보세요.
            </p>
            <Button
              size="lg"
              className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 text-lg shadow-lg"
              onClick={scrollToForm}
            >
              사례 먼저 보기 + 알림받기
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Service Introduction */}
      <section id="service" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-gowun">
              우리 동네 아파트 인테리어, 이제는 다릅니다
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center p-6 border-none shadow-lg">
                <CardContent className="p-0">
                  <Building2 className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">실제 아파트별 시공 사례</h3>
                  <p className="text-gray-600">
                    잠실엘스 84㎡, 반포자이 59㎡ 등<br />
                    실제 사례 기반
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center p-6 border-none shadow-lg">
                <CardContent className="p-0">
                  <Ruler className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">가입만 하면 도면 + 스타일 추천 제공</h3>
                  <p className="text-gray-600">
                    전문가가 고른 맞춤 스타일까지
                    <br />
                    자동 연결
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center p-6 border-none shadow-lg">
                <CardContent className="p-0">
                  <Users className="w-12 h-12 text-red-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold mb-3">전화 없이 상담 가능</h3>
                  <p className="text-gray-600">
                    체크만 하면 1분 만에
                    <br />
                    상담 요청 완료!
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Usage Scenario */}
      <section id="process" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-gowun">이렇게 사용합니다</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { step: 1, title: "아파트/평형 검색", icon: Home },
                { step: 2, title: "시공 포트폴리오 미리보기", icon: Star },
                { step: 3, title: "가입 → 도면 + 추천 확인", icon: CheckCircle },
                { step: 4, title: "체크형 상담 신청", icon: Checkbox },
                { step: 5, title: "맞춤 전문가 연결", icon: Users },
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-6 bg-white p-6 rounded-lg shadow-sm">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-red-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                  </div>
                  <item.icon className="w-6 h-6 text-gray-400" />
                </div>
              ))}
            </div>
            <p className="text-center text-gray-500 mt-8 italic">*현재는 예시 UI로, 실제 기능은 준비 중입니다.</p>
          </div>
        </div>
      </section>

      {/* Demo UI Section */}
      <section id="portfolio" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 font-gowun">시공 사례 미리보기</h2>

            {/* Portfolio Grid */}
            <div className="grid grid-cols-2 gap-4 mb-12 max-w-2xl mx-auto">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="relative group cursor-pointer">
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={`/placeholder.svg?height=300&width=300&text=Portfolio ${item}`}
                      alt={`Portfolio ${item}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    <div className="text-white text-center">
                      <p className="font-semibold">가입 후 열람 가능</p>
                      <Button size="sm" className="mt-2" onClick={scrollToForm}>
                        가입하기
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Style Recommendation Cards */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold mb-4">스타일 추천 시스템</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Palette className="w-5 h-5 text-red-500" />
                      <span>모던 미니멀</span>
                      <Badge variant="secondary">추천</Badge>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Palette className="w-5 h-5 text-red-500" />
                      <span>스칸디나비안</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Palette className="w-5 h-5 text-red-500" />
                      <span>내추럴 우드</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 mt-4">체크 기반 추천 시스템, 곧 공개됩니다</p>
                </CardContent>
              </Card>

              <Card className="p-6 relative overflow-hidden">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold mb-4">도면 미리보기</h3>
                  <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-white bg-opacity-80 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <p className="font-semibold text-gray-700">도면은 가입 후 열람 가능</p>
                        <Button size="sm" className="mt-2" onClick={scrollToForm}>
                          가입하기
                        </Button>
                      </div>
                    </div>
                    <img
                      src="/placeholder.svg?height=200&width=300&text=Floor Plan"
                      alt="Floor plan preview"
                      className="w-full h-full object-cover rounded-lg blur-sm"
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Type Check */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 font-gowun">딱 맞는 인테리어를 위해</h2>
            <p className="text-xl text-center text-gray-600 mb-16 font-gowun">몇 가지만 알려주세요</p>

            <div className="space-y-8">
              {/* Timing */}
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Clock className="w-5 h-5 mr-2 text-red-500" />
                    희망 시공 시기
                  </h3>
                  <RadioGroup
                    value={formData.timing}
                    onValueChange={(value) => setFormData({ ...formData, timing: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="thisMonth" id="thisMonth" />
                      <Label htmlFor="thisMonth">이번 달</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1-3months" id="1-3months" />
                      <Label htmlFor="1-3months">1~3개월 내</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="undecided" id="undecided" />
                      <Label htmlFor="undecided">미정</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Budget */}
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <DollarSign className="w-5 h-5 mr-2 text-red-500" />
                    예상 예산
                  </h3>
                  <RadioGroup
                    value={formData.budget}
                    onValueChange={(value) => setFormData({ ...formData, budget: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="under1000" id="under1000" />
                      <Label htmlFor="under1000">1,000만 미만</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="1000-2000" id="1000-2000" />
                      <Label htmlFor="1000-2000">1,000~2,000만</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="over2000" id="over2000" />
                      <Label htmlFor="over2000">2,000만 이상</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Family */}
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-red-500" />
                    우리집 가족 구성
                  </h3>
                  <RadioGroup
                    value={formData.family}
                    onValueChange={(value) => setFormData({ ...formData, family: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="single" id="single" />
                      <Label htmlFor="single">1인가구</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="couple" id="couple" />
                      <Label htmlFor="couple">부부</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="withKids" id="withKids" />
                      <Label htmlFor="withKids">자녀 동반</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Priority */}
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <Star className="w-5 h-5 mr-2 text-red-500" />
                    가장 중요하게 생각하는 부분
                  </h3>
                  <RadioGroup
                    value={formData.priority}
                    onValueChange={(value) => setFormData({ ...formData, priority: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="style" id="style" />
                      <Label htmlFor="style">스타일</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="insulation" id="insulation" />
                      <Label htmlFor="insulation">단열</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="storage" id="storage" />
                      <Label htmlFor="storage">수납</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="budget" id="budget" />
                      <Label htmlFor="budget">예산</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>

              {/* Experience */}
              <Card className="p-6">
                <CardContent className="p-0">
                  <h3 className="text-lg font-semibold mb-4 flex items-center">
                    <CheckCircle className="w-5 h-5 mr-2 text-red-500" />
                    인테리어 경험 여부
                  </h3>
                  <RadioGroup
                    value={formData.experience}
                    onValueChange={(value) => setFormData({ ...formData, experience: value })}
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="first" id="first" />
                      <Label htmlFor="first">처음이에요</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="experienced" id="experienced" />
                      <Label htmlFor="experienced">예전에 해봤어요</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Form Section */}
      <section id="formSection" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 font-gowun">출시 알림 받기 + 도면 & 스타일 추천 먼저 보기</h2>
              <p className="text-xl text-gray-600 font-gowun">
                웨이팅 리스트에 등록하시면,
                <br />
                오픈 시 가장 먼저 포트폴리오와 도면 열람 권한을 드려요.
              </p>
            </div>

            <Card className="p-8">
              <CardContent className="p-0">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-base font-medium">
                      이름
                    </Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="mt-2"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-base font-medium">
                      이메일
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="mt-2"
                      required
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 text-white py-3 text-lg"
                    disabled={
                      !formData.timing ||
                      !formData.budget ||
                      !formData.family ||
                      !formData.priority ||
                      !formData.experience
                    }
                  >
                    웨이팅 리스트 등록하기
                  </Button>

                  <p className="text-sm text-gray-500 text-center">
                    ※ 위 체크 항목 기반으로 1차 상담 적합 여부를 판단합니다.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-2">InteriorON</h3>
            <p className="text-gray-400 mb-8">전문가의 감각을 ON</p>

            <div className="flex justify-center space-x-8 mb-8">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                개인정보처리방침
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
                <Globe className="w-4 h-4 mr-1" />
                블로그
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors flex items-center">
                <Instagram className="w-4 h-4 mr-1" />
                인스타그램
              </a>
            </div>

            <p className="text-gray-500 text-sm">© 2025 InteriorON. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
