
from django.shortcuts import render, redirect
from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from .models import ContactMessage
from .forms import ContactForm


def home(request):
    # Skills Section
    skills = [
        {'name': 'Python',     'level': 78, 'icon': '🐍', 'color': '#a8edbb'},
        {'name': 'Django',     'level': 62, 'icon': '🌿', 'color': '#a8d8ea'},
        {'name': 'HTML/CSS',   'level': 72, 'icon': '🎨', 'color': '#ffd6e0'},
        {'name': 'JavaScript', 'level': 52, 'icon': '⚡', 'color': '#fff3cd'},
        {'name': 'SQL',        'level': 58, 'icon': '🗄️', 'color': '#e8d5f5'},
        {'name': 'Git',        'level': 66, 'icon': '🔧', 'color': '#fde8d8'},
    ]

    # Tags Section (Fix for split error)
    tags = [
        "Python", "Django", "HTML5", "CSS3",
        "JavaScript", "Bootstrap", "SQLite",
        "Git", "OOP", "REST APIs"
    ]

    # Certifications Section
    certifications = [
        {
            'title': 'Python Skill Up',
            'issuer': 'GeeksforGeeks × NationSkillUp',
            'year': '2025',
            'image': 'portfolio/images/certificate.png',
            'badge': '🏆',
        },
        {
            'title': 'Python Fundamentals',
            'issuer': 'Online Course',
            'year': '2024',
            'image': None,
            'badge': '📜',
        },
        {
            'title': 'Django Basics & Web Development',
            'issuer': 'Web Development Tutorials',
            'year': '2024',
            'image': None,
            'badge': '🌐',
        },
    ]

    context = {
        'skills': skills,
        'certifications': certifications,
        'tags': tags,
        'form': ContactForm(),
    }

    return render(request, 'portfolio/index.html', context)


def contact(request):
    if request.method == 'POST':
        form = ContactForm(request.POST)

        if form.is_valid():
            # Save to database
            ContactMessage.objects.create(
                name=form.cleaned_data['name'],
                email=form.cleaned_data['email'],
                subject=form.cleaned_data['subject'],
                message=form.cleaned_data['message'],
            )

            # Send email (optional)
            try:
                send_mail(
                    subject=f"Portfolio: {form.cleaned_data['subject']}",
                    message=(
                        f"From: {form.cleaned_data['name']} "
                        f"({form.cleaned_data['email']})\n\n"
                        f"{form.cleaned_data['message']}"
                    ),
                    from_email=settings.EMAIL_HOST_USER,
                    recipient_list=['jeyssahjoy09@gmail.com'],
                    fail_silently=True,
                )
            except Exception:
                pass

            messages.success(request, "✨ Message sent! I'll get back to you soon.")
            return redirect('home')

        else:
            messages.error(request, "Please fill all fields correctly.")

    return redirect('home')
