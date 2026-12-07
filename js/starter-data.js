(function (global) {
  "use strict";

  // Banco fijo de repaso: redacción breve a partir de las fuentes indicadas.
  // No consulta una IA ni inventa fechas de examen o marcas de aprendizaje.
  var epitelio = "OpenStax, Anatomy and Physiology 2e, §4.2 Epithelial Tissue. https://openstax.org/books/anatomy-and-physiology-2e/pages/4-2-epithelial-tissue";
  var conectivo = "OpenStax, Anatomy and Physiology 2e, §4.3 Connective Tissue Supports and Protects. https://openstax.org/books/anatomy-and-physiology-2e/pages/4-3-connective-tissue-supports-and-protects";
  var embrion = "OpenStax, Anatomy and Physiology 2e, §28.2 Embryonic Development. https://openstax.org/books/anatomy-and-physiology-2e/pages/28-2-embryonic-development";
  var inmunidad = "NIH / NIGMS, Kimberly Smith (2023), What Is the Immune System? https://www.nigms.nih.gov/biobeat/2023/12/what-is-the-immune-system";

  global.MedRepasoStarterData = {
    version: 1,
    temas: [
      { id: "inicial-epitelio", nombre: "Tejido epitelial y sus clasificaciones", asignatura: "Morfología", fechaParcial: "" },
      { id: "inicial-conectivo", nombre: "Tejido conectivo y cartílago", asignatura: "Morfología", fechaParcial: "" },
      { id: "inicial-embrion", nombre: "Desarrollo embrionario temprano", asignatura: "Embriología", fechaParcial: "" },
      { id: "inicial-inmunidad", nombre: "Inmunidad innata y adaptativa", asignatura: "Inmunología", fechaParcial: "" }
    ],
    tarjetas: [
      {
        id: "inicial-epi-1", temaId: "inicial-epitelio",
        pregunta: "¿Qué diferencia a un epitelio simple de uno estratificado?",
        respuesta: "El simple tiene una capa celular; el estratificado presenta varias capas superpuestas. En el estratificado, la forma de las células superficiales determina su nombre.",
        referencia: epitelio
      },
      {
        id: "inicial-epi-2", temaId: "inicial-epitelio",
        pregunta: "¿Cuáles son las tres formas básicas de las células epiteliales?",
        respuesta: "Planas o escamosas, cúbicas y cilíndricas. Se distinguen por su aspecto aplanado, aproximadamente cúbico o más alto que ancho, respectivamente.",
        referencia: epitelio
      },
      {
        id: "inicial-epi-3", temaId: "inicial-epitelio",
        pregunta: "¿Cómo recibe nutrientes un epitelio sin vasos sanguíneos propios?",
        respuesta: "Los nutrientes llegan por difusión desde tejidos subyacentes o desde su superficie. Los vasos no atraviesan la membrana basal para entrar al epitelio.",
        referencia: epitelio
      },
      {
        id: "inicial-epi-4", temaId: "inicial-epitelio",
        pregunta: "¿Por qué el epitelio seudoestratificado parece tener varias capas?",
        respuesta: "Sus núcleos están a distintas alturas. Aunque algunas células no llegan a la superficie libre, todas contactan la lámina basal: constituye una sola capa.",
        referencia: epitelio
      },
      {
        id: "inicial-con-1", temaId: "inicial-conectivo",
        pregunta: "¿Qué célula produce gran parte de la matriz del tejido conectivo propiamente dicho?",
        respuesta: "El fibroblasto. Sus productos incluyen proteínas y polisacáridos que contribuyen a las fibras y a la sustancia fundamental de la matriz extracelular.",
        referencia: conectivo
      },
      {
        id: "inicial-con-2", temaId: "inicial-conectivo",
        pregunta: "¿Cómo se llaman las células del cartílago y los espacios que ocupan?",
        respuesta: "Las células se denominan condrocitos y están alojadas en lagunas dentro de la matriz cartilaginosa.",
        referencia: conectivo
      },
      {
        id: "inicial-con-3", temaId: "inicial-conectivo",
        pregunta: "¿Cómo llegan los nutrientes a los condrocitos si el cartílago es avascular?",
        respuesta: "Deben difundirse a través de la matriz. La ausencia de vasos en el cartílago contribuye a su lenta reparación.",
        referencia: conectivo
      },
      {
        id: "inicial-emb-1", temaId: "inicial-embrion",
        pregunta: "¿Qué componentes principales se distinguen en un blastocisto?",
        respuesta: "Una masa celular interna, que dará origen al embrión; una capa externa llamada trofoblasto; y una cavidad llena de líquido, el blastocele.",
        referencia: embrion
      },
      {
        id: "inicial-emb-2", temaId: "inicial-embrion",
        pregunta: "¿Cuándo comienza la implantación y en qué tejido ocurre?",
        respuesta: "Comienza hacia el final de la primera semana después de la fecundación. El blastocisto se adhiere e introduce en el endometrio, con participación del trofoblasto.",
        referencia: embrion
      },
      {
        id: "inicial-emb-3", temaId: "inicial-embrion",
        pregunta: "¿Qué capas forman el disco embrionario bilaminar de la segunda semana?",
        respuesta: "Epiblasto e hipoblasto. El epiblasto se relaciona con la cavidad amniótica y el hipoblasto con el saco vitelino.",
        referencia: embrion
      },
      {
        id: "inicial-inm-1", temaId: "inicial-inmunidad",
        pregunta: "¿En qué difieren la rapidez inicial y la especificidad de la inmunidad innata y la adaptativa?",
        respuesta: "La innata está preparada para actuar de inmediato o en horas. La respuesta adaptativa inicial requiere varios días y reconoce antígenos específicos.",
        referencia: inmunidad
      },
      {
        id: "inicial-inm-2", temaId: "inicial-inmunidad",
        pregunta: "¿Qué ejemplos de barreras de la inmunidad innata puedes mencionar?",
        respuesta: "La piel y las mucosas constituyen barreras físicas; el ácido gástrico y la lisozima de lágrimas y saliva contribuyen a la defensa química.",
        referencia: inmunidad
      },
      {
        id: "inicial-inm-3", temaId: "inicial-inmunidad",
        pregunta: "¿Qué hacen los anticuerpos en el reconocimiento de un microorganismo?",
        respuesta: "Son proteínas específicas para antígenos. Al unirse a estructuras del microorganismo, facilitan que otros componentes de la respuesta inmune lo identifiquen y eliminen.",
        referencia: inmunidad
      },
      {
        id: "inicial-inm-4", temaId: "inicial-inmunidad",
        pregunta: "¿Qué permite la memoria inmunológica de la respuesta adaptativa?",
        respuesta: "Responder con mayor rapidez y eficacia cuando vuelve a encontrarse el mismo agente reconocido previamente.",
        referencia: inmunidad
      }
    ]
  };
})(window);
