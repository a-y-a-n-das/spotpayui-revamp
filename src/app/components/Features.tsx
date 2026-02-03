import { motion } from 'motion/react';
import { Globe, Brain, Shield, CreditCard } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Global transfers',
    subtitle: 'No borders, no delays.',
    description: 'Transfer money abroad or spend anywhere locally.',
    gradient: 'from-blue-500 to-cyan-500',
    bgColor: 'bg-blue-50',
  },
  {
    icon: Brain,
    title: 'AI-powered insights',
    subtitle: 'Smarter spending & saving.',
    description: 'Get personalized insights and saving suggestions.',
    gradient: 'from-purple-500 to-pink-500',
    bgColor: 'bg-purple-50',
  },
  {
    icon: Shield,
    title: 'Enterprise-grade security',
    subtitle: 'End-to-end encryption.',
    description: 'Your funds and data are always protected.',
    gradient: 'from-green-500 to-emerald-500',
    bgColor: 'bg-green-50',
  },
  {
    icon: CreditCard,
    title: 'Spend anywhere',
    subtitle: 'SpotPay card worldwide.',
    description: 'Pay online or offline with your SpotPay card, wherever you are.',
    gradient: 'from-orange-500 to-red-500',
    bgColor: 'bg-orange-50',
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Built for modern{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              global finance
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to manage your money across borders
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <div className="relative overflow-hidden bg-white rounded-3xl p-8 h-full border border-gray-200 shadow-lg hover:shadow-2xl transition-all">
                {/* Gradient Background Accent */}
                <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${feature.gradient} opacity-5 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2 group-hover:opacity-10 transition-opacity`} />
                
                <div className="relative">
                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-2xl ${feature.bgColor} mb-6 group-hover:scale-110 transition-transform`}>
                    <div className={`w-10 h-10 bg-gradient-to-br ${feature.gradient} rounded-lg flex items-center justify-center`}>
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className={`text-sm font-semibold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent mb-3`}>
                    {feature.subtitle}
                  </p>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          <StatCard number="150+" label="Countries supported" />
          <StatCard number="$2B+" label="Transferred globally" />
          <StatCard number="500K+" label="Active users" />
          <StatCard number="< 1s" label="Transaction speed" />
        </motion.div>
      </div>
    </section>
  );
}

function StatCard({ number, label }: { number: string; label: string }) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="text-center p-6 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
    >
      <div className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent mb-2">
        {number}
      </div>
      <div className="text-sm text-gray-600">{label}</div>
    </motion.div>
  );
}
