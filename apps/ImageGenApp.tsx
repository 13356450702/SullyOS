import React, { useState } from 'react';

// 这是一个最简单的“生图”页面
const ImageGenApp: React.FC = () => {
  const [prompt, setPrompt] = useState(''); // 存用户输入的字
  const [imageUrl, setImageUrl] = useState(''); // 存生成的图片链接

  // 点击“生成”按钮时执行的逻辑
  const handleGenerate = () => {
    // 这里暂时先放一个假图片，等以后你弄到API了，在这里换成真正的发请求代码
    alert("你输入了：" + prompt + "。目前是测试版，稍后接入API。");
    setImageUrl('https://picsum.photos/200/200'); // 随机给一张网图做测试
  };

  return (
    <div style={{ padding: '20px', backgroundColor: '#fff', height: '100%' }}>
      <h2>🎨 我的专属画室</h2>
      
      {/* 输入框 */}
      <input 
        type="text" 
        placeholder="请输入你想画什么..." 
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        style={{ width: '100%', padding: '10px', marginBottom: '10px', border: '1px solid #ccc' }}
      />
      
      {/* 按钮 */}
      <button 
        onClick={handleGenerate}
        style={{ padding: '10px 20px', backgroundColor: '#fbcfe8', border: 'none', borderRadius: '5px' }}
      >
        开始生成
      </button>

      {/* 图片显示区 */}
      {imageUrl && (
        <div style={{ marginTop: '20px' }}>
          <img src={imageUrl} alt="生成的图" style={{ width: '100%', borderRadius: '10px' }} />
        </div>
      )}
    </div>
  );
};

export default ImageGenApp;
