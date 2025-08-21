import PropTypes from "prop-types";
import "./Contact.scss";
import SectionHeading from "../SectionHeading/SectionHeading";
import { Icon } from "@iconify/react";
import SocialLinks from "../SocialLinks/SocialLinks";
import { useState } from "react";

// >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// Troque pelo seu ID do Formspree (ex.: "xwkgrdjq")
const FORMSPREE_ID = "xeozyodn";
const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;
// <<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<<

const Contact = ({ data, socialData }) => {
  const { title, text, subTitle } = data;

  const [isSubmitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // {type: 'success'|'error', msg: string}

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const form = e.target;

    // Anti-spam (honeypot): se preenchido, ignora
    if (form.company.value) {
      setSubmitting(false);
      return;
    }

    const fd = new FormData(form);
    // Garantir que o backend receba "message"
    if (!fd.get("message") && fd.get("msg")) {
      fd.set("message", fd.get("msg"));
    }

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: fd,
      });
      const json = await res.json();

      if (res.ok) {
        setStatus({ type: "success", msg: "Mensagem enviada. Obrigado! 👋" });
        form.reset();
      } else {
        const msg =
          json.errors?.map((e) => e.message).join(", ") ||
          "Não foi possível enviar. Tente novamente.";
        setStatus({ type: "error", msg });
      }
    } catch (err) {
      setStatus({ type: "error", msg: "Erro de conexão. Tente novamente." });
    } finally {
      setSubmitting(false);
    }
  };

  // WhatsApp (só dígitos: DDI+DDD+número)
  const waNumber = "5582996107441"; // ajuste para o seu
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    "Oi Rodrigo, vim do seu site e quero um orçamento."
  )}`;

  return (
    <section id="contact" className="st-dark-bg">
      <div className="st-height-b100 st-height-lg-b80"></div>
      <SectionHeading title="Contato" />

      <div
        className="container"
        data-aos="fade-up"
        data-aos-duration="800"
        data-aos-delay="500"
      >
        <div className="row d-flex">
          {/* === Formulário === */}
          <div className="col-lg-6">
            <h3 className="st-contact-title">Solicite seu orçamento</h3>

            {status && (
              <div
                className={`st-alert ${status.type}`}
                role="status"
                aria-live="polite"
              >
                {status.msg}
              </div>
            )}

            <form className="st-contact-form" onSubmit={handleSubmit}>
              {/* Honeypot invisível para bots */}
              <input
                type="text"
                name="company"
                autoComplete="off"
                tabIndex="-1"
                style={{ position: "absolute", left: "-9999px" }}
              />

              {/* Campos */}
              <div className="st-form-field">
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Seu nome"
                  required
                />
              </div>
              <div className="st-form-field">
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Email"
                  required
                />
              </div>
              <div className="st-form-field">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="Assunto"
                  required
                />
              </div>
              <div className="st-form-field">
                <textarea
                  cols="30"
                  rows="10"
                  id="msg"
                  name="message"
                  placeholder="Mensagem"
                  required
                ></textarea>
              </div>

              {/* Opcional: já envia um assunto padrão para o Formspree */}
              <input type="hidden" name="_subject" value="Contato pelo site" />

              <button
                className="st-btn st-style1 st-color1"
                type="submit"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Enviando..." : "Enviar"}
              </button>
            </form>

            <div className="st-height-b0 st-height-lg-b30"></div>
          </div>

          {/* === Infos de contato === */}
          <div className="col-lg-6">
            <div className="st-height-b0 st-height-lg-b40"></div>
            <h3 className="st-contact-title">{title}</h3>
            <div className="st-contact-text">{text}</div>

            <div className="st-contact-info-wrap">
              <div className="st-single-contact-info">
                <div className="st-icon-wrap">
                  <Icon icon="fa-regular:envelope" />
                </div>
                <div className="st-single-info-details">
                  <h4>Email</h4>
                  <a href="mailto:rodrigobs4@gmail.com">rodrigobs4@gmail.com</a>
                </div>
              </div>

              <div className="st-single-contact-info">
                <div className="st-icon-wrap">
                  <Icon icon="fa-brands:whatsapp" />
                </div>
                <div className="st-single-info-details">
                  <h4>WhatsApp</h4>
                  <a href={waHref} target="_blank" rel="noreferrer">
                    +55 (82) 99610-7441
                  </a>
                </div>
              </div>

              <div className="st-single-contact-info">
                <div className="st-icon-wrap">
                  <Icon icon="mdi:location" />
                </div>
                <div className="st-single-info-details">
                  <h4>Endereço</h4>
                  <span>Maceió-AL, Brasil</span>
                </div>
              </div>

              <div className="st-social-info">
                <div className="st-social-text">{subTitle}</div>
                <SocialLinks data={socialData} />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="st-height-b100 st-height-lg-b80"></div>
    </section>
  );
};

Contact.propTypes = {
  data: PropTypes.object,
  socialData: PropTypes.array,
};

export default Contact;
