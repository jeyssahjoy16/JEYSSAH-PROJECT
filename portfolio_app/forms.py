from django import forms


class ContactForm(forms.Form):
    name = forms.CharField(
        max_length=120,
        widget=forms.TextInput(attrs={
            'class': 'form-input',
            'placeholder': 'Your Full Name',
            'id': 'id_name',
        })
    )
    email = forms.EmailField(
        widget=forms.EmailInput(attrs={
            'class': 'form-input',
            'placeholder': 'your@email.com',
            'id': 'id_email',
        })
    )
    subject = forms.CharField(
        max_length=220,
        widget=forms.TextInput(attrs={
            'class': 'form-input',
            'placeholder': 'What is this about?',
            'id': 'id_subject',
        })
    )
    message = forms.CharField(
        widget=forms.Textarea(attrs={
            'class': 'form-textarea',
            'placeholder': 'Your message...',
            'rows': 5,
            'id': 'id_message',
        })
    )
