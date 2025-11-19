import { useState } from 'react'

export default function CategorySelector({
  categories,
  selected = [],
  onChange,
  min = 3,
  max = 5
}) {
  const [expandedCategories, setExpandedCategories] = useState([])

  const toggleCategory = (categoryId) => {
    if (expandedCategories.includes(categoryId)) {
      setExpandedCategories(expandedCategories.filter(id => id !== categoryId))
    } else {
      setExpandedCategories([...expandedCategories, categoryId])
    }
  }

  const toggleTopic = (categoryId, topic) => {
    const topicWithCategory = {
      topic_id: topic.id,
      topic_name: topic.name,
      category: categoryId,
      selection_order: selected.length
    }

    if (selected.find(t => t.topic_id === topic.id)) {
      // Remove topic
      onChange(selected.filter(t => t.topic_id !== topic.id))
    } else {
      // Add topic (if under max)
      if (selected.length < max) {
        onChange([...selected, topicWithCategory])
      }
    }
  }

  const isTopicSelected = (topicId) => {
    return selected.some(t => t.topic_id === topicId)
  }

  return (
    <div className="space-y-4">
      {/* Counter */}
      <div className="text-center mb-6">
        <span className={`text-lg font-semibold ${
          selected.length >= min && selected.length <= max
            ? 'text-sage-400'
            : 'text-amber-400'
        }`}>
          {selected.length} of {min}-{max} selected
        </span>
      </div>

      {/* Categories */}
      <div className="space-y-3">
        {categories.map((category) => {
          const isExpanded = expandedCategories.includes(category.id)

          return (
            <div key={category.id} className="border border-gray-300 rounded-y-lg overflow-hidden">
              {/* Category Header */}
              <button
                type="button"
                onClick={() => toggleCategory(category.id)}
                className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 transition-colors focus-ring"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <span className="font-semibold text-ink-900">{category.name}</span>
                </div>
                <span className="text-2xl text-slate-700">
                  {isExpanded ? '−' : '+'}
                </span>
              </button>

              {/* Category Topics (Expandable) */}
              {isExpanded && (
                <div className="bg-gray-50 border-t border-gray-300 p-2">
                  {category.topics.map((topic) => {
                    const isSelected = isTopicSelected(topic.id)
                    const isDisabled = !isSelected && selected.length >= max

                    return (
                      <button
                        key={topic.id}
                        type="button"
                        onClick={() => !isDisabled && toggleTopic(category.id, topic)}
                        disabled={isDisabled}
                        className={`w-full flex items-center gap-3 p-3 rounded-y text-left transition-all ${
                          isSelected
                            ? 'bg-yblue-500 text-white'
                            : isDisabled
                            ? 'bg-white text-gray-400 cursor-not-allowed'
                            : 'bg-white text-slate-700 hover:bg-blue-50 hover:border-yblue-500'
                        }`}
                      >
                        {/* Checkbox */}
                        <div className={`flex-shrink-0 w-5 h-5 border-2 rounded flex items-center justify-center ${
                          isSelected
                            ? 'border-white bg-white'
                            : 'border-gray-400'
                        }`}>
                          {isSelected && (
                            <span className="text-yblue-500 text-sm font-bold">✓</span>
                          )}
                        </div>

                        {/* Topic Name */}
                        <span className="text-sm">{topic.name}</span>
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Warning if trying to select too many */}
      {selected.length >= max && (
        <div className="text-center text-sm text-amber-400 bg-amber-50 p-3 rounded-y">
          You've reached the maximum of {max} topics
        </div>
      )}

      {/* Helper Text */}
      {selected.length < min && (
        <div className="text-center text-sm text-slate-700">
          Select at least {min - selected.length} more {min - selected.length === 1 ? 'topic' : 'topics'} to continue
        </div>
      )}
    </div>
  )
}
