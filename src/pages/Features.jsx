import React from "react";
import {
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  BoltIcon,
  CloudArrowUpIcon,
} from "@heroicons/react/24/outline";

const features = [
  {
    title: "Instant Messaging",
    desc: "Real-time messaging with fast and secure delivery.",
    icon: ChatBubbleLeftRightIcon,
  },
  {
    title: "Secure System",
    desc: "Your data is protected with modern security standards.",
    icon: ShieldCheckIcon,
  },
  {
    title: "Fast Performance",
    desc: "Optimized for speed and smooth user experience.",
    icon: BoltIcon,
  },
  {
    title: "Cloud Backup",
    desc: "Automatic cloud backup so you never lose your data.",
    icon: CloudArrowUpIcon,
  },
];

const Features = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">Our Features</h1>
        <p className="text-gray-600">
          Powerful features designed to make your experience better, faster, and
          more secure.
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition duration-300"
          >
            <feature.icon className="h-10 w-10 text-blue-600 mb-4" />

            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              {feature.title}
            </h3>

            <p className="text-gray-600 text-sm">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
