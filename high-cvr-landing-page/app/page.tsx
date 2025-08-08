'use client'

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle, Clock, Shield, Star, Phone, Mail, ArrowRight, Users, Award, Zap, MapPin, CreditCard, Calendar, User, Send } from 'lucide-react'
import { useState } from 'react'

export default function BenriyaLP() {
  const [isFormSubmitted, setIsFormSubmitted] = useState(false)

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsFormSubmitted(true)
    setTimeout(() => setIsFormSubmitted(false), 3000)
  }

  const scrollToForm = () => {
    document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-green-50">
      {/* Fixed CTA Bar */}
      <div className="fixed bottom-0 left-0 right-0 bg-red-500 text-white p-4 shadow-lg z-50 md:hidden">
        <div className="flex gap-2">
          <a 
            href="tel:09012674915" 
            className="flex-1 bg-white text-red-500 py-3 px-4 rounded-lg font-bold text-center flex items-center justify-center gap-2"
          >
            <Phone className="w-5 h-5" />
            今すぐ電話
          </a>
          <button 
            onClick={scrollToForm}
            className="flex-1 bg-red-700 text-white py-3 px-4 rounded-lg font-bold text-center flex items-center justify-center gap-2"
          >
            <Mail className="w-5 h-5" />
            相談フォーム
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="bg-green-600 text-white py-2 text-center text-sm">
        <div className="container mx-auto px-4">
          🔥 本日限定！先着10名様だけの特別キャンペーン実施中 🔥
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="text-center lg:text-left">
              <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
                東京地元密着の便利屋<br />ご近所お助け便
              </h1>
              
              <div className="bg-red-500 text-white py-4 px-6 rounded-lg mb-8 inline-block">
                <div className="text-xl md:text-2xl font-bold mb-2">
                  電話１本即見積り！本日先着10名限定 特別割引き
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <div className="flex items-center gap-2 text-left">
                  <CheckCircle className="w-5 h-5 text-gray-800 flex-shrink-0" />
                  <span className="text-gray-700">即日対応・最短15分で駆けつけ</span>
                </div>
                <div className="flex items-center gap-2 text-left">
                  <CheckCircle className="w-5 h-5 text-gray-800 flex-shrink-0" />
                  <span className="text-gray-700">年中無休・日時相談も柔軟対応</span>
                </div>
                <div className="flex items-center gap-2 text-left">
                  <CheckCircle className="w-5 h-5 text-gray-800 flex-shrink-0" />
                  <span className="text-gray-700">経験豊かな明るい作業員が即解決</span>
                </div>
                <div className="flex items-center gap-2 text-left">
                  <CheckCircle className="w-5 h-5 text-gray-800 flex-shrink-0" />
                  <span className="text-gray-700">東京エリア限定対応5,500円〜</span>
                </div>
                <div className="flex items-center gap-2 text-left md:col-span-2">
                  <CheckCircle className="w-5 h-5 text-gray-800 flex-shrink-0" />
                  <span className="text-gray-700">強引な営業ゼロ・初回10%オフ</span>
                </div>
              </div>

              <p className="text-lg text-gray-700 mb-8 font-semibold">
                引越・粗大ゴミ回収・不用品・お墓参り・遺品整理まで何でも対応
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <a 
                  href="tel:09012674915"
                  className="bg-red-500 hover:bg-red-600 text-white px-8 py-6 text-xl font-bold rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-6 h-6" />
                  09012674915
                </a>
                <button 
                  onClick={scrollToForm}
                  className="border-2 border-gray-800 text-gray-800 hover:bg-gray-100 px-8 py-6 text-lg rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  メールで相談
                </button>
              </div>

              <p className="text-sm text-gray-600">
                「ホームページを見た」とお伝えください
              </p>
            </div>

            {/* Right Column - Operator Image */}
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="/images/operator.jpg" 
                  alt="親切丁寧な女性オペレーターがお客様のご相談をお受けします" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -bottom-4 -left-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-bold">24時間365日対応</div>
              </div>
              
              <div className="absolute -top-4 -left-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
                <div className="text-sm font-bold">最短15分で到着</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer */}
      <section className="bg-green-50 py-12 border-y-4 border-green-400">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-red-600 mb-6">
            🎯 本日限定！先着10名様だけの特別キャンペーン
          </h2>
          <p className="text-lg text-gray-700 mb-6">今すぐお電話いただいた方限定で以下の特典をご用意！</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-6">
            <Card className="p-4 border-2 border-green-400 bg-white">
              <CardContent className="p-0 text-center">
                <div className="text-2xl mb-2">✨</div>
                <div className="font-bold text-red-600">初回10%オフ</div>
                <div className="text-sm text-gray-600">通常料金から10%割引でご提供</div>
              </CardContent>
            </Card>
            <Card className="p-4 border-2 border-green-400 bg-white">
              <CardContent className="p-0 text-center">
                <div className="text-2xl mb-2">✨</div>
                <div className="font-bold text-red-600">出張費0円</div>
                <div className="text-sm text-gray-600">お見積りまで完全無料</div>
              </CardContent>
            </Card>
            <Card className="p-4 border-2 border-green-400 bg-white">
              <CardContent className="p-0 text-center">
                <div className="text-2xl mb-2">✨</div>
                <div className="font-bold text-red-600">見積書発行</div>
                <div className="text-sm text-gray-600">明朗会計で安心</div>
              </CardContent>
            </Card>
            <Card className="p-4 border-2 border-green-400 bg-white">
              <CardContent className="p-0 text-center">
                <div className="text-2xl mb-2">✨</div>
                <div className="font-bold text-red-600">当日即対応</div>
                <div className="text-sm text-gray-600">最短15分で駆けつけ</div>
              </CardContent>
            </Card>
          </div>

          <div className="text-red-600 font-bold">
            <p>※本日23:59まで・先着10名様限定</p>
            <p>※他のキャンペーンとの併用不可</p>
          </div>
        </div>
      </section>

      {/* Problems Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            こんなお悩み、ありませんか？
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
            {[
              "重い物を運べない...一人では限界がある",
              "粗大ゴミの処分方法がわからない",
              "遺品整理を頼みたいけど、どこに相談すればいいの？",
              "お墓参りに行けない...代わりに行ってもらえる？",
              "引越しの手伝いを頼める人がいない",
              "便利屋はどこも同じ...料金が不透明で不安"
            ].map((problem, index) => (
              <Card key={index} className="p-6 border-l-4 border-l-red-500 bg-red-50">
                <CardContent className="p-0">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 text-xl">❌</span>
                    <span className="text-gray-700 font-medium">{problem}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center bg-green-100 p-8 rounded-lg">
            <p className="text-xl text-gray-700 mb-4">
              <span className="font-bold">そんな風に思っていませんか？</span>
            </p>
            <p className="text-lg text-gray-600 mb-6">
              実は、多くの方が「便利屋はどこも同じ」「料金が高そう」「信頼できるかわからない」と思い込んでいます。<br />
              でも、それは大きな間違いです。
            </p>
            <p className="text-xl font-bold text-gray-800">
              地元東京で9年間、リピート率9割を誇る私たちには理由があります。
            </p>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">
            もう悩まない！東京の便利屋トラブルは私たちが解決します
          </h2>
          <h3 className="text-2xl mb-6">最短15分で到着！プロが即対応でその場で解決</h3>
          <h4 className="text-xl mb-8">地元密着の経験と実績で、根本からお悩みを解決！</h4>
          
          <div className="max-w-4xl mx-auto text-left bg-white text-gray-700 p-8 rounded-lg">
            <p className="mb-4">
              重い荷物・粗大ゴミ・遺品整理・お墓参り代行...「どこに頼めばいいのかわからない」「料金が不安」「本当にすぐ来てくれるの？」そんな不安を抱えたまま一人で悩んでいませんか？
            </p>
            <p className="mb-4">
              「家族に迷惑をかけたくない」「でも自分では限界がある」そんなジレンマを感じている方も多いはずです。
            </p>
            <p className="mb-6">
              でも、ご安心ください。私たちは東京地元密着の便利屋のプロフェッショナル。電話１本で即見積り、最短15分で駆けつけ、豊富な経験と確かな技術で、どんなお困りごとも親切丁寧に解決します。
            </p>
            
            <div className="bg-green-100 p-6 rounded-lg">
              <h5 className="text-xl font-bold text-gray-800 mb-4">ご近所お助け便の便利屋サービス</h5>
              <p>
                東京地元密着で9年間、2,000件以上の実績を誇る便利屋・何でも屋サービスです。「電話１本即見積り」をモットーに、粗大ゴミ回収から遺品整理、お墓参り代行まで、お客様のあらゆるお困りごとに対応。経験豊かな明るいスタッフが、強引な営業は一切せず、お客様第一の親切丁寧な対応でお悩みを解決いたします。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-12 bg-green-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-gray-800 mb-2">9年</div>
              <div className="text-gray-600">創業からの実績</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-gray-800 mb-2">2,000+</div>
              <div className="text-gray-600">件以上の対応実績</div>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md">
              <div className="text-4xl font-bold text-gray-800 mb-2">90%</div>
              <div className="text-gray-600">リピート率</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
            ご利用いただいたお客様から、たくさんの喜びの声が届いています！
          </h2>
          <h3 className="text-xl text-center text-gray-600 mb-12">
            なぜ多くの方が「またお願いしたい」と言うのか？
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 bg-green-50 border border-green-200">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shadow-md">
                    <img 
                      src="/images/testimonial-1.jpg" 
                      alt="T・K様からの手書きメッセージ" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">T・K様（男性・58歳）</div>
                    <div className="text-sm text-gray-600">目黒区</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "一人暮らしで重い家具の移動ができず困っていました。以前別の業者に見積もりを頼んだこともありましたが、料金が高くて断念。今回はこちらにお願いして、電話での説明が丁寧で安心感がありました。当日も時間通りに来てくださり、作業も手際よく完了。料金も事前の見積もり通りで、本当に頼んでよかったと思います。一人暮らしの強い味方です。"
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-green-50 border border-green-200">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shadow-md">
                    <img 
                      src="/images/testimonial-2.jpg" 
                      alt="お客様からの手書きメッセージ" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">匿名希望（女性・45歳）</div>
                    <div className="text-sm text-gray-600">渋谷区</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "実家の遺品整理で依頼しました。初めてのことで何から手をつけていいか分からなかったのですが、最初の相談から丁寧に教えていただけて助かりました。作業中も故人への配慮を忘れず、大切な物は必ず確認してくださり、心温まる対応でした。料金も明確で、追加費用もなく安心できました。プロの対応に感謝しています。"
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-green-50 border border-green-200">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shadow-md bg-green-100 flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">M・I様（女性・62歳）</div>
                    <div className="text-sm text-gray-600">世田谷区</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "高齢の母のお墓参り代行をお願いしました。足腰が弱くなり、遠方のお墓まで行けなくなったため相談したところ、快く引き受けてくださいました。お墓の清掃から献花まで丁寧に行っていただき、写真付きの報告書もいただけて安心しました。母も大変喜んでおり、定期的にお願いしたいと思います。"
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-green-50 border border-green-200">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shadow-md bg-green-100 flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">Y・K様（男性・41歳）</div>
                    <div className="text-sm text-gray-600">品川区</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "急な転勤で引越しの手伝いを依頼しました。短期間での対応だったため断られるかと思いましたが、快く対応していただき感激です。梱包から運搬まで全てお任せでき、新居での家具配置まで相談に乗ってくださいました。スタッフの方々も気さくで、引越しのストレスが大幅に軽減されました。"
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-green-50 border border-green-200">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shadow-md bg-green-100 flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">匿名希望（女性・35歳）</div>
                    <div className="text-sm text-gray-600">新宿区</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "ゴミ屋敷状態になってしまった部屋の片付けをお願いしました。恥ずかしくて他の業者には相談できませんでしたが、こちらは秘密厳守で対応してくださり安心でした。スタッフの方も嫌な顔一つせず、むしろ励ましの言葉をかけてくださり、心が救われました。部屋がきれいになって新しいスタートが切れそうです。"
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-green-50 border border-green-200">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-20 h-16 rounded-lg overflow-hidden shadow-md bg-green-100 flex items-center justify-center">
                    <User className="w-8 h-8 text-gray-600" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800">S・U様（男性・67歳）</div>
                    <div className="text-sm text-gray-600">杉並区</div>
                  </div>
                </div>
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">
                  "庭木の剪定と粗大ゴミの回収を同時にお願いしました。他社だと別々の業者に頼む必要があると言われましたが、こちらは何でも対応してくださるので助かりました。作業も丁寧で、近所への配慮も行き届いており、ご近所さんからも「いい業者さんね」と言われました。リピート率9割というのも納得です。"
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-red-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            🎯 今すぐお電話ください！先着10名様限定特典
          </h2>
          <p className="text-xl mb-2">初回10%オフ + 出張費0円 + 見積書発行</p>
          <p className="text-lg mb-8">本日23:59まで・先着10名様限定の特別キャンペーン実施中！</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a 
              href="tel:09012674915"
              className="bg-white text-red-500 p-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Phone className="w-6 h-6" />
                <span className="font-bold">お電話でのお問い合わせ</span>
              </div>
              <div className="text-3xl font-bold">09012674915</div>
              <div className="text-sm text-gray-600">営業時間：8時〜21時（年中無休）</div>
            </a>
            
            <button 
              onClick={scrollToForm}
              className="bg-white text-red-500 p-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Mail className="w-6 h-6" />
                <span className="font-bold">メールでのお問い合わせ</span>
              </div>
              <div className="text-lg font-bold">exitplus.mc@gmail.com</div>
              <div className="text-sm text-gray-600">24時間受付・最短1時間以内に返信</div>
            </button>
          </div>

          <div className="text-center">
            <p className="text-lg font-bold mb-2">「ホームページを見た」とお伝えください</p>
            <p className="text-xl font-bold">最短15分で駆けつけます！</p>
            <p className="text-sm mt-4">お気軽にご相談ください。強引な営業は一切いたしません。</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-green-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">選ばれる理由はここにある</h2>
          <h3 className="text-xl text-center text-gray-600 mb-12">信頼と実績の便利屋専門店</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-xl font-bold text-center mb-4 text-gray-800">創業9年の実績</h4>
                <p className="text-gray-700 text-center">
                  東京都内で2,000件以上の便利屋サービスを手がけ、リピート率9割を誇る信頼と安心の施工実績で、どんなお困りごとにも確実に対応します。
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-xl font-bold text-center mb-4 text-gray-800">電話１本即見積り</h4>
                <p className="text-gray-700 text-center">
                  お電話いただければその場で概算見積りを提示し、詳細は現地で正確にお見積りいたします。明朗会計で追加料金なしの安心システムです。
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-xl font-bold text-center mb-4 text-gray-800">最短15分対応</h4>
                <p className="text-gray-700 text-center">
                  年中無休で営業し、お客さまの緊急事態に最短15分で駆けつけ、迅速な問題解決で日常生活への影響を最小限に抑えます。
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-xl font-bold text-center mb-4 text-gray-800">経験豊かなスタッフ</h4>
                <p className="text-gray-700 text-center">
                  便利屋専門の経験豊かな作業員が親切丁寧に対応し、確実な技術力で一度の作業で完全解決を実現します。
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-xl font-bold text-center mb-4 text-gray-800">強引な営業ゼロ</h4>
                <p className="text-gray-700 text-center">
                  お客様のご要望を最優先に考え、無理な押し売りや強引な勧誘は一切行いません。プライバシーも厳守し、秘密保持を徹底しています。
                </p>
              </CardContent>
            </Card>

            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-gray-800" />
                </div>
                <h4 className="text-xl font-bold text-center mb-4 text-gray-800">何でも対応可能</h4>
                <p className="text-gray-700 text-center">
                  粗大ゴミ回収・不用品処分・引越し手伝い・遺品整理・お墓参り代行・庭木剪定・家具移動など、他社で断られるような案件でも柔軟に対応いたします。
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Target Customers */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">こんな時は今すぐご相談ください！</h2>
          <h3 className="text-xl text-center text-gray-600 mb-12">こんな方に選ばれています！</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "一人暮らしの方",
                description: "突然の粗大ゴミ処分や重い家具の移動が必要になっても、一人では対応が困難です。プロに依頼すれば、安全かつ迅速に作業が完了し、安心して日常生活を続けることができます。"
              },
              {
                title: "高齢者世帯の方",
                description: "年齢とともに体力が衰え、以前は簡単にできた作業が困難になってきます。無理をして転倒やケガをするリスクを避けるためにも、専門業者の利用が安全です。"
              },
              {
                title: "忙しいビジネスパーソン",
                description: "仕事が忙しく、平日は時間が取れない方でも、柔軟な日時調整で対応いたします。休日を有効活用するためにも、面倒な作業はプロに任せて、ご自身の時間を大切にしていただけます。"
              },
              {
                title: "女性の一人暮らし",
                description: "重い物の運搬や高所作業など、女性には負担の大きい作業も多くあります。女性スタッフの対応も可能で、安心してご利用いただけます。"
              },
              {
                title: "急な引越しや転勤の方",
                description: "短期間での引越し準備や不用品処分が必要な場合、一人では対応しきれません。即日対応可能な当社なら、急なご依頼にも柔軟に対応いたします。"
              },
              {
                title: "遺品整理が必要な方",
                description: "故人の遺品整理は精神的にも肉体的にも負担が大きい作業です。プロに依頼することで、故人への敬意を払いながら丁寧に整理を行います。"
              }
            ].map((item, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow bg-green-50 border border-green-200">
                <CardContent className="p-0">
                  <h4 className="text-lg font-bold mb-3 text-gray-800">{item.title}</h4>
                  <p className="text-gray-700">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Profile */}
      <section className="py-16 bg-green-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">代表者ご挨拶</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="w-48 h-48 rounded-full overflow-hidden flex-shrink-0 shadow-lg">
                    <img 
                      src="/images/ceo.jpg" 
                      alt="株式会社ビヌスタ 代表取締役 吉沢拓哉" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl text-gray-800 font-bold mb-4">吉沢拓哉</h3>
                    <div className="text-gray-700 space-y-4">
                      <p>
                        はじめまして。東京都目黒区で便利屋・何でも屋を営んでおります、吉沢拓哉と申します。
                      </p>
                      <p>
                        私がこの事業を始めたきっかけは、一人暮らしの祖母が重い荷物を運べずに困っている姿を見たことでした。「誰かに頼みたいけど、家族に迷惑をかけたくない」そんな祖母の言葉が心に残り、地域の皆様のお役に立てる仕事をしたいと思うようになりました。
                      </p>
                      <p>
                        創業から9年、おかげさまで2,000件以上のお客様にご利用いただき、リピート率9割という信頼をいただいております。これも「お客様第一」の気持ちを忘れず、一つ一つのお仕事に真摯に取り組んできた結果だと思っております。
                      </p>
                      <p>
                        「困った時の頼れるパートナー」として、これからも東京の皆様のお役に立てるよう、スタッフ一同精進してまいります。どんな小さなことでも、お気軽にご相談ください。
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">明朗会計・安心の料金体系</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 border-2 border-green-600 bg-green-50">
              <CardContent className="p-0">
                <div className="text-center mb-8">
                  <div className="text-4xl font-bold text-gray-800 mb-2">
                    基本料金：5,500円〜<span className="text-lg text-gray-600">（税込）</span>
                  </div>
                  <Badge className="bg-red-500 text-white text-lg px-4 py-2">初回限定10%オフ</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-bold mb-4 text-gray-800">基本料金に含まれるもの：</h4>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-800" />
                        <span className="text-gray-700">出張費（東京都内）</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-800" />
                        <span className="text-gray-700">基本作業費（1時間以内）</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-800" />
                        <span className="text-gray-700">見積り費用</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-gray-800" />
                        <span className="text-gray-700">簡易清掃</span>
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold mb-4 text-gray-800">お支払い方法：</h4>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <Badge variant="outline" className="border-green-300 text-gray-700">現金</Badge>
                      <Badge variant="outline" className="border-green-300 text-gray-700">銀行振込</Badge>
                      <Badge variant="outline" className="border-green-300 text-gray-700">VISA</Badge>
                      <Badge variant="outline" className="border-green-300 text-gray-700">Master</Badge>
                      <Badge variant="outline" className="border-green-300 text-gray-700">JCB</Badge>
                      <Badge variant="outline" className="border-green-300 text-gray-700">AMEX</Badge>
                      <Badge variant="outline" className="border-green-300 text-gray-700">Diners</Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      作業完了後のお支払いとなります。
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-green-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">初めてでも安心！作業完了までの5ステップ</h2>
          <h3 className="text-xl text-center text-gray-600 mb-12">プロの便利屋はこう進みます！</h3>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {[
                {
                  step: "STEP1",
                  title: "お問い合わせ・ご相談",
                  description: "お電話またはメールからご連絡ください。お困りの内容をヒアリングし、緊急性や対応エリアを確認のうえ、最短で作業スタッフを手配します。概算見積りもその場でお伝えできます。"
                },
                {
                  step: "STEP2",
                  title: "現場到着・状況の確認",
                  description: (
                    <>
                      <a href="tel:09012674915" className="text-green-600 hover:text-green-700 underline font-medium">お電話</a>
                      または
                      <button onClick={scrollToForm} className="text-green-600 hover:text-green-700 underline font-medium bg-transparent border-none cursor-pointer">メール</button>
                      からご連絡ください。お困りの内容をヒアリングし、緊急性や対応エリアを確認のうえ、最短で作業スタッフを手配します。概算見積りもその場でお伝えできます。
                    </>
                  )
                },
                {
                  step: "STEP3",
                  title: "正式お見積りのご提示",
                  description: "作業内容と費用をわかりやすくご説明し、正式なお見積りを提示します。追加料金の可能性がある場合も事前にお伝えし、お客様のご納得をいただいてから作業を開始するので安心です。"
                },
                {
                  step: "STEP4",
                  title: "作業の実施",
                  description: "専門道具と確かな技術で、安全かつ迅速に作業を行います。作業中も状況を随時ご説明しながら進めるので、ご不安は不要です。近隣への配慮も忘れず、騒音や振動を最小限に抑えて作業いたします。"
                },
                {
                  step: "STEP5",
                  title: "作業完了・確認・お支払い",
                  description: "作業完了後、仕上がりを一緒に確認していただきます。ご満足いただけることを確認したうえで、ご精算となります。現金・クレジットカード・銀行振込に対応しており、お客様のご都合に合わせてお支払いいただけます。"
                }
              ].map((item, index) => (
                <Card key={index} className="p-6 bg-white border border-green-200">
                  <CardContent className="p-0">
                    <div className="flex gap-6">
                      <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-3">
                          <Badge className="bg-green-100 text-gray-800">{item.step}</Badge>
                          <h4 className="text-xl font-bold text-gray-800">{item.title}</h4>
                        </div>
                        <p className="text-gray-700">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">お客様からよく寄せられるご質問にお答えします</h2>
          <h3 className="text-xl text-center text-gray-600 mb-12">初めてでも安心！よくあるご質問はこちら</h3>
          
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              {
                q: "作業はどのくらいの時間で終わりますか？",
                a: "作業内容や量にもよりますが、一般的な粗大ゴミ回収や家具移動であれば1〜2時間ほどで完了します。遺品整理や大規模な不用品回収の場合は半日〜1日程度かかる場合もあります。事前調査後、正確な作業時間をご案内いたします。"
              },
              {
                q: "本当に最短15分で来てくれますか？",
                a: "はい、東京都内であれば交通状況にもよりますが、最短15分での到着を心がけています。ただし、道路状況や作業の混雑状況により多少お時間をいただく場合もございます。お急ぎの場合は事前にお伝えいただければ、可能な限り迅速に対応いたします。"
              },
              {
                q: "どんな作業まで対応してもらえますか？",
                a: "粗大ゴミ回収、不用品処分、引越し手伝い、遺品整理、お墓参り代行、庭木剪定、ハウスクリーニング、家具組み立てなど、生活全般のお困りごとに対応しています。「こんなことも頼めるの？」という内容でも、まずはお気軽にご相談ください。"
              },
              {
                q: "料金はいくらくらいかかりますか？",
                a: "基本料金は5,500円からとなっており、作業内容や時間により変動します。お電話でのご相談時に概算をお伝えし、現地で正確なお見積りを提示いたします。追加料金が発生する場合は事前にご説明し、ご納得いただいてから作業を開始するので安心です。"
              },
              {
                q: "女性スタッフに対応してもらえますか？",
                a: "はい、女性スタッフの対応も可能です（指定料1,100円）。一人暮らしの女性の方や、女性スタッフをご希望の場合は、お申し込み時にお伝えください。ただし、スケジュールの都合上、ご希望に添えない場合もございますので、事前にご相談いただければと思います。"
              },
              {
                q: "見積もりは無料ですか？",
                a: "はい、現地調査・お見積もりは完全無料で対応しています。出張費もかかりません。無理な営業や強引な契約は一切ありませんのでご安心ください。内容にご納得いただいたうえでご契約となります。"
              },
              {
                q: "土日祝日でも対応してもらえますか？",
                a: "はい、年中無休で対応しております。土日祝日でも追加料金はかかりません。平日お忙しい方でも安心してご利用いただけます。ただし、年末年始などの特別な期間は事前にご相談ください。"
              },
              {
                q: "秘密は守ってもらえますか？",
                a: "はい、プライバシーの保護と秘密厳守を徹底しております。遺品整理やゴミ屋敷清掃など、デリケートな内容でも安心してお任せください。スタッフには守秘義務を徹底指導しており、お客様の個人情報や作業内容が外部に漏れることは一切ありません。"
              }
            ].map((faq, index) => (
              <Card key={index} className="p-6 bg-green-50 border border-green-200">
                <CardContent className="p-0">
                  <h4 className="text-lg font-bold mb-3 text-gray-800">Q. {faq.q}</h4>
                  <p className="text-gray-700">A. {faq.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-red-500 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">
            🎯 今すぐお電話ください！先着10名様限定特典
          </h2>
          <p className="text-xl mb-2">初回10%オフ + 出張費0円 + 見積書発行</p>
          <p className="text-lg mb-8">本日23:59まで・先着10名様限定の特別キャンペーン実施中！</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a 
              href="tel:09012674915"
              className="bg-white text-red-500 p-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Phone className="w-6 h-6" />
                <span className="font-bold">お電話でのお問い合わせ</span>
              </div>
              <div className="text-3xl font-bold">09012674915</div>
              <div className="text-sm text-gray-600">営業時間：8時〜21時（年中無休）</div>
            </a>
            
            <button 
              onClick={scrollToForm}
              className="bg-white text-red-500 p-6 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Mail className="w-6 h-6" />
                <span className="font-bold">メールでのお問い合わせ</span>
              </div>
              <div className="text-lg font-bold">exitplus.mc@gmail.com</div>
              <div className="text-sm text-gray-600">24時間受付・最短1時間以内に返信</div>
            </button>
          </div>

          <div className="text-center">
            <p className="text-lg font-bold mb-2">「ホームページを見た」とお伝えください</p>
            <p className="text-xl font-bold">最短15分で駆けつけます！</p>
            <p className="text-sm mt-4">お気軽にご相談ください。強引な営業は一切いたしません。</p>
          </div>
        </div>
      </section>

      {/* Company Info */}
      <section className="py-12 bg-green-100">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">会社情報</h2>
          
          <div className="max-w-2xl mx-auto">
            <Card className="p-6 bg-white border border-green-200">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong className="text-gray-800">事業者名：</strong> <span className="text-gray-700">株式会社ビヌスタ</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">代表者：</strong> <span className="text-gray-700">吉沢拓哉</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">所在地：</strong> <span className="text-gray-700">東京都目黒区</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">電話番号：</strong> <span className="text-gray-700">09012674915</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">メール：</strong> <span className="text-gray-700">exitplus.mc@gmail.com</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">営業時間：</strong> <span className="text-gray-700">8時〜21時</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">定休日：</strong> <span className="text-gray-700">年中無休</span>
                  </div>
                  <div>
                    <strong className="text-gray-800">資本金：</strong> <span className="text-gray-700">100万円</span>
                  </div>
                  <div className="md:col-span-2">
                    <strong className="text-gray-800">サービス内容：</strong> <span className="text-gray-700">便利屋・何でも屋サービス</span>
                  </div>
                  <div className="md:col-span-2">
                    <strong className="text-gray-800">対応エリア：</strong> <span className="text-gray-700">東京都内</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">私たちの想い</h2>
          <h3 className="text-xl text-center text-gray-600 mb-12">一人で悩まず、気軽に頼れる存在でありたい</h3>
          
          <div className="max-w-4xl mx-auto text-gray-700 space-y-6">
            <p>
              現代社会では、核家族化や高齢化が進み、「ちょっとしたお困りごと」を気軽に相談できる人が身近にいない方が増えています。私たちは、そんな方々の「困った」を解決する、地域の頼れるパートナーでありたいと考えています。
            </p>
            <p>
              重い荷物を運べない一人暮らしの方、遺品整理で途方に暮れているご家族、お墓参りに行けずに心を痛めている方...どんな小さなことでも、「こんなこと頼んでいいのかな？」と遠慮する必要はありません。
            </p>
            <p>
              私たちにとって、お客様の「ありがとう」の一言が何よりの励みです。東京で暮らすすべての方が、安心して快適な毎日を送れるよう、これからも心を込めてサービスを提供してまいります。
            </p>
            <div className="text-center mt-8">
              <p className="text-xl font-bold text-gray-800">
                株式会社ビヌスタ 代表取締役 吉沢拓哉
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-16 bg-green-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-4 text-gray-800">
            お気軽にご相談ください
          </h2>
          <p className="text-center text-gray-600 mb-12">
            24時間受付・最短1時間以内に返信いたします
          </p>
          
          <div className="max-w-2xl mx-auto">
            <Card className="p-8 bg-white border border-green-200">
              <CardContent className="p-0">
                {isFormSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-gray-800" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">送信完了</h3>
                    <p className="text-gray-700">
                      お問い合わせありがとうございます。<br />
                      最短1時間以内にご返信いたします。
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-6">
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-2">
                        お名前 <span className="text-red-500">*</span>
                      </label>
                      <Input 
                        type="text" 
                        required 
                        placeholder="山田太郎"
                        className="w-full border-green-300 focus:border-green-600"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-2">
                        電話番号 <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <Input 
                          type="tel" 
                          required 
                          placeholder="090-1234-5678"
                          className="w-full border-green-300 focus:border-green-600 pr-24"
                        />
                        <a 
                          href="tel:09012674915"
                          className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-green-600 text-white px-3 py-1 rounded text-sm font-medium hover:bg-green-700 transition-colors"
                        >
                          📞 発信
                        </a>
                      </div>
                      <p className="text-xs text-gray-600 mt-1">
                        右のボタンをタップすると直接お電話できます
                      </p>
                    </div>
                    
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-2">
                        ご相談内容 <span className="text-red-500">*</span>
                      </label>
                      <Textarea 
                        required
                        placeholder="粗大ゴミの回収をお願いしたいです。冷蔵庫とソファーの処分を検討しています。"
                        className="w-full h-32 border-green-300 focus:border-green-600"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-800 mb-2">
                        希望連絡方法
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center">
                          <input type="radio" name="contact" value="phone" className="mr-2" />
                          <span className="text-gray-700">電話</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="contact" value="email" className="mr-2" />
                          <span className="text-gray-700">メール</span>
                        </label>
                        <label className="flex items-center">
                          <input type="radio" name="contact" value="both" className="mr-2" defaultChecked />
                          <span className="text-gray-700">どちらでも</span>
                        </label>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      className="w-full bg-red-500 hover:bg-red-600 text-white py-4 text-lg font-bold"
                    >
                      <Send className="w-5 h-5 mr-2" />
                      無料相談を送信する
                    </Button>
                    
                    <p className="text-xs text-gray-600 text-center">
                      送信いただいた個人情報は、お問い合わせ対応のみに使用し、適切に管理いたします。
                    </p>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="text-2xl font-bold mb-4">ご近所お助け便</div>
          <p className="text-gray-400 text-sm mb-4">
            東京地元密着の便利屋・何でも屋
          </p>
          <div className="flex justify-center items-center gap-4 text-sm">
            <span>📞 09012674915</span>
            <span>✉️ exitplus.mc@gmail.com</span>
          </div>
          <p className="text-gray-500 text-xs mt-4">
            © 2024 株式会社ビヌスタ. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Bottom padding for mobile fixed CTA */}
      <div className="h-20 md:h-0"></div>
    </div>
  )
}
