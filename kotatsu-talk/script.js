document.addEventListener('DOMContentLoaded', () => {
  /* =========================================
     1. ヘッダーのスクロール時シャドウ制御
  ========================================= */
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 12) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* =========================================
     2. スクロール連動フェードインアニメーション
  ========================================= */
  const fadeTargets = document.querySelectorAll('.fade-up');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  fadeTargets.forEach((el) => observer.observe(el));

  /* =========================================
     3. ヒーロー内スマホ画面のミニ体験機能
  ========================================= */
  const sampleTypes = [
    'アイデア爆発！ワクワク探求チーム',
    'じっくり深掘り！ロジカル分析チーム',
    '思いやり抜群！調和サポートチーム',
    'スピード突破！行動派チャレンジチーム'
  ];
  let currentTypeIndex = 0;

  const topicCard = document.getElementById('topicCardDemo');
  const topicText = document.getElementById('topicTextDemo');

  if (topicCard && topicText) {
    topicCard.addEventListener('click', () => {
      currentTypeIndex = (currentTypeIndex + 1) % sampleTypes.length;
      topicText.textContent = sampleTypes[currentTypeIndex];
    });
  }

  document.querySelectorAll('.reaction-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      const countEl = pill.querySelector('.count');
      if (countEl) {
        countEl.textContent = Number(countEl.textContent) + 1;
      }
    });
  });

  /* =========================================
     4. Q&A アコーディオン開閉
  ========================================= */
  document.querySelectorAll('.qa-q').forEach((questionEl) => {
    const toggleAccordion = () => {
      const item = questionEl.closest('.qa-item');
      const toggleIcon = questionEl.querySelector('.qa-toggle');
      const isClosed = item.classList.toggle('is-closed');

      questionEl.setAttribute('aria-expanded', String(!isClosed));
      if (toggleIcon) {
        toggleIcon.textContent = isClosed ? '＋' : '−';
      }
    };

    questionEl.addEventListener('click', toggleAccordion);
    questionEl.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleAccordion();
      }
    });
  });

  /* =========================================
     5. みんなの声・コメント欄（3件制限＋もっと見る＋運営返信）
  ========================================= */
  const STORAGE_KEY = 'tsunagupu_lp_comments_v2';
  const INITIAL_VISIBLE_COUNT = 3;
  let isCommentsExpanded = false;

  const defaultComments = [
    {
      id: 'sample-1',
      author: '大学2年・けんた',
      tag: '使ってみた感想',
      body: 'ゼミの初回グループワークで使いました！診断結果からおすすめの目的とゲームまで自動で提案されるので、初対面でも緊張せずに進められました。',
      createdAt: '2026/12/09 18:20',
      reply: {
        body: '嬉しいご感想ありがとうございます！初対面のグループワークでもスムーズに場が温まったとのことで何よりです。ぜひ次回は10問診断も試してみてください！',
        repliedAt: '2026/12/09 20:05'
      }
    },
    {
      id: 'sample-2',
      author: 'サークル幹事・みお',
      tag: '機能・お題のリクエスト',
      body: '春の新歓イベントで使いたいです！初対面でも話しやすいライトなお題カードの種類がもっと増えると嬉しいです。',
      createdAt: '2026/12/09 14:40',
      reply: {
        body: 'リクエストありがとうございます！新歓など初対面の場でもすぐ打ち解けられるお題カードを順次追加予定ですので、ぜひ楽しみにお待ちください！',
        repliedAt: '2026/12/09 16:15'
      }
    },
    {
      id: 'sample-3',
      author: '人見知り大学1年・あお',
      tag: '使ってみた感想',
      body: '自分から話題を振るのが苦手なのですが、アプリがルールとお題を出してくれるので気負わずに会話に入れました！',
      createdAt: '2026/12/08 19:10',
      reply: null
    },
    {
      id: 'sample-4',
      author: 'インターン参加生・りく',
      tag: '質問・相談',
      body: 'オンラインのブレイクアウトルームでも画面共有しながら使えました！スマホとPC両方から同じグループIDで入れますか？',
      createdAt: '2026/12/07 21:05',
      reply: {
        body: 'はい、スマホ・PC・タブレットどの端末からでも同じグループIDを入力すれば一緒に参加できます！オンラインワークでもぜひご活用ください。',
        repliedAt: '2026/12/08 09:30'
      }
    }
  ];

  const loadComments = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // localStorage無効時はデフォルトデータを返す
    }
    return defaultComments;
  };

  const saveComments = (comments) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // 保存容量超過等の場合は無視
    }
  };

  const formatNow = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    return `${y}/${m}/${d} ${hh}:${mm}`;
  };

  let commentsData = loadComments();

  const commentForm = document.getElementById('commentForm');
  const authorInput = document.getElementById('commentAuthor');
  const tagSelect = document.getElementById('commentTag');
  const bodyTextarea = document.getElementById('commentBody');
  const charCounter = document.getElementById('charCounter');
  const commentListEl = document.getElementById('commentList');
  const commentsCountEl = document.getElementById('commentsCount');
  const adminModeToggle = document.getElementById('adminModeToggle');
  const moreWrapEl = document.getElementById('commentsMoreWrap');
  const toggleMoreBtn = document.getElementById('toggleMoreCommentsBtn');

  if (bodyTextarea && charCounter) {
    bodyTextarea.addEventListener('input', () => {
      charCounter.textContent = `${bodyTextarea.value.length} / 300`;
    });
  }

  if (adminModeToggle && commentListEl) {
    adminModeToggle.addEventListener('change', () => {
      commentListEl.classList.toggle('is-admin-mode', adminModeToggle.checked);
    });
  }

  if (toggleMoreBtn) {
    toggleMoreBtn.addEventListener('click', () => {
      isCommentsExpanded = !isCommentsExpanded;
      renderComments();
    });
  }

  const renderComments = () => {
    if (!commentListEl || !commentsCountEl) return;

    const totalCount = commentsData.length;
    commentsCountEl.textContent = `全 ${totalCount} 件のコメント`;
    commentListEl.innerHTML = '';

    const visibleComments = isCommentsExpanded
      ? commentsData
      : commentsData.slice(0, INITIAL_VISIBLE_COUNT);

    visibleComments.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'comment-card';

      const meta = document.createElement('div');
      meta.className = 'comment-meta';

      const metaLeft = document.createElement('div');
      metaLeft.className = 'comment-meta-left';

      const authorSpan = document.createElement('span');
      authorSpan.className = 'comment-author';
      authorSpan.textContent = item.author;

      const tagSpan = document.createElement('span');
      tagSpan.className = 'comment-tag-badge';
      tagSpan.textContent = item.tag;

      metaLeft.append(authorSpan, tagSpan);

      const dateSpan = document.createElement('span');
      dateSpan.className = 'comment-date';
      dateSpan.textContent = item.createdAt;

      meta.append(metaLeft, dateSpan);

      const textP = document.createElement('p');
      textP.className = 'comment-text';
      textP.textContent = item.body;

      card.append(meta, textP);

      if (item.reply && item.reply.body) {
        const replyBox = document.createElement('div');
        replyBox.className = 'official-reply-box';

        const replyHeader = document.createElement('div');
        replyHeader.className = 'official-reply-header';

        const badge = document.createElement('span');
        badge.className = 'official-badge';
        badge.textContent = '💬 つなぐーぷ運営からの返信';

        const replyDate = document.createElement('span');
        replyDate.className = 'comment-date';
        replyDate.textContent = item.reply.repliedAt || '';

        replyHeader.append(badge, replyDate);

        const replyText = document.createElement('p');
        replyText.className = 'official-reply-text';
        replyText.textContent = item.reply.body;

        replyBox.append(replyHeader, replyText);
        card.appendChild(replyBox);
      }

      const adminArea = document.createElement('div');
      adminArea.className = 'admin-reply-area';

      const replyTextarea = document.createElement('textarea');
      replyTextarea.className = 'form-control form-textarea';
      replyTextarea.rows = 2;
      replyTextarea.placeholder = '運営チームからの返信内容を入力...';
      replyTextarea.value = item.reply ? item.reply.body : '';

      const controls = document.createElement('div');
      controls.className = 'admin-reply-controls';

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'btn-comment-delete';
      deleteBtn.textContent = 'このコメントを削除';
      deleteBtn.addEventListener('click', () => {
        commentsData = commentsData.filter((c) => c.id !== item.id);
        saveComments(commentsData);
        renderComments();
      });

      const saveReplyBtn = document.createElement('button');
      saveReplyBtn.type = 'button';
      saveReplyBtn.className = 'btn-reply-save';
      saveReplyBtn.textContent = item.reply ? '返信を更新する' : '運営として返信する';
      saveReplyBtn.addEventListener('click', () => {
        const replyVal = replyTextarea.value.trim();
        if (!replyVal) {
          item.reply = null;
        } else {
          item.reply = {
            body: replyVal,
            repliedAt: formatNow()
          };
        }
        saveComments(commentsData);
        renderComments();
      });

      controls.append(deleteBtn, saveReplyBtn);
      adminArea.append(replyTextarea, controls);
      card.appendChild(adminArea);

      commentListEl.appendChild(card);
    });

    if (moreWrapEl && toggleMoreBtn) {
      if (totalCount > INITIAL_VISIBLE_COUNT) {
        moreWrapEl.style.display = 'block';
        const remaining = totalCount - INITIAL_VISIBLE_COUNT;
        toggleMoreBtn.textContent = isCommentsExpanded
          ? 'コメントを閉じる'
          : `もっと見る（残り ${remaining} 件）`;
      } else {
        moreWrapEl.style.display = 'none';
      }
    }
  };

  if (commentForm) {
    commentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const bodyVal = bodyTextarea.value.trim();
      if (!bodyVal) return;

      const authorVal = authorInput.value.trim() || 'ゲストさん';
      const tagVal = tagSelect.value;

      const newComment = {
        id: `comment-${Date.now()}`,
        author: authorVal,
        tag: tagVal,
        body: bodyVal,
        createdAt: formatNow(),
        reply: null
      };

      commentsData.unshift(newComment);
      saveComments(commentsData);
      renderComments();

      bodyTextarea.value = '';
      charCounter.textContent = '0 / 300';
    });
  }

  renderComments();

  /* =========================================
     6. group作成＆グループID発行モーダル
  ========================================= */
  const modal = document.getElementById('createModal');
  const openBtns = document.querySelectorAll('.open-modal-btn');
  const closeBtn = document.getElementById('closeModalBtn');
  const generateBtn = document.getElementById('generateUrlBtn');
  const groupInput = document.getElementById('groupNameInput');
  const resultBox = document.getElementById('modalResult');
  const urlDisplay = document.getElementById('generatedUrl');
  const copyBtn = document.getElementById('copyUrlBtn');

const APP_URL = "https://groupwork-isd.web.app/app/";

const closeModal = () => {
  modal.classList.remove('active');
};

openBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    window.location.href = APP_URL;
  });
});
  closeBtn.addEventListener('click', closeModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });

  generateBtn.addEventListener('click', () => {
    const name = groupInput.value.trim() || 'なかよしグループ';
    const groupId = Math.random().toString(36).substring(2, 8).toUpperCase();
    urlDisplay.textContent = `グループID: ${groupId}（${name}）`;
    urlDisplay.dataset.groupId = groupId;
    resultBox.style.display = 'block';
    copyBtn.textContent = 'グループIDをコピーする';
  });

  copyBtn.addEventListener('click', async () => {
    const targetText = urlDisplay.dataset.groupId || urlDisplay.textContent;
    try {
      await navigator.clipboard.writeText(targetText);
      copyBtn.textContent = 'コピーしました！';
    } catch {
      copyBtn.textContent = 'IDを選択してコピーしてください';
    }
  });
});